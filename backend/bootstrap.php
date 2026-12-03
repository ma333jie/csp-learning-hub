<?php
declare(strict_types=1);

function config(): array {
    static $config;
    if ($config !== null) return $config;
    $local = is_file(__DIR__ . '/config.php') ? require __DIR__ . '/config.php' : [];
    $env = getenv('CSP_ENV') ?: ($local['environment'] ?? 'development');
    $config = array_merge([
        'environment' => $env,
        'dsn' => getenv('CSP_DSN') ?: 'sqlite:' . __DIR__ . '/var/studio.sqlite',
        'db_user' => getenv('CSP_DB_USER') ?: '',
        'db_password' => getenv('CSP_DB_PASSWORD') ?: '',
        'secure_cookies' => $env === 'production',
        'session_path' => __DIR__ . '/var/sessions',
    ], $local);
    return $config;
}
function db(): PDO {
    static $db;
    if ($db) return $db;
    $c = config();
    if (!is_dir(__DIR__ . '/var')) mkdir(__DIR__ . '/var', 0700, true);
    $db = new PDO($c['dsn'], $c['db_user'], $c['db_password'], [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION, PDO::ATTR_DEFAULT_FETCH_MODE=>PDO::FETCH_ASSOC, PDO::ATTR_EMULATE_PREPARES=>false]);
    if ($db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'sqlite') {
        $db->exec('PRAGMA foreign_keys=ON; PRAGMA busy_timeout=5000; PRAGMA journal_mode=WAL;');
    }
    if ($c['environment'] === 'development') initialize($db);
    return $db;
}
function initialize(PDO $db): void {
    $mysql = $db->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
    $tail = $mysql ? ' ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci' : '';
    $text = $mysql ? 'MEDIUMTEXT' : 'TEXT';
    $db->exec("CREATE TABLE IF NOT EXISTS users (
        id VARCHAR(36) PRIMARY KEY, email VARCHAR(190) NOT NULL UNIQUE, name VARCHAR(80) NOT NULL,
        password_hash VARCHAR(255) NOT NULL, role VARCHAR(16) NOT NULL DEFAULT 'student',
        class_code VARCHAR(40) NOT NULL DEFAULT '', created_at VARCHAR(30) NOT NULL
    )$tail");
    $db->exec("CREATE TABLE IF NOT EXISTS attempts (
        id VARCHAR(36) PRIMARY KEY, user_id VARCHAR(36) NOT NULL, lesson_id VARCHAR(60) NOT NULL,
        component_id VARCHAR(80) NOT NULL, points DOUBLE NOT NULL, max_points DOUBLE NOT NULL,
        answered INTEGER NOT NULL, total INTEGER NOT NULL, completed INTEGER NOT NULL,
        revision INTEGER NOT NULL, created_at VARCHAR(30) NOT NULL, updated_at VARCHAR(30) NOT NULL,
        FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    )$tail");
    $db->exec("CREATE TABLE IF NOT EXISTS progress (
        user_id VARCHAR(36) NOT NULL, lesson_id VARCHAR(60) NOT NULL, state_json $text NOT NULL,
        updated_at VARCHAR(30) NOT NULL, PRIMARY KEY(user_id,lesson_id),
        FOREIGN KEY(user_id) REFERENCES users(id) ON DELETE CASCADE
    )$tail");
    $db->exec("CREATE TABLE IF NOT EXISTS login_limits (
        bucket VARCHAR(64) PRIMARY KEY, hits INTEGER NOT NULL, started INTEGER NOT NULL
    )$tail");
}
function query(string $sql, array $params=[]): PDOStatement { $s=db()->prepare($sql); $s->execute($params); return $s; }
function now(): string { return (new DateTimeImmutable('now',new DateTimeZone('UTC')))->format('Y-m-d\TH:i:s.u\Z'); }
function uuid(): string { $b=random_bytes(16);$b[6]=chr((ord($b[6])&15)|64);$b[8]=chr((ord($b[8])&63)|128);$h=bin2hex($b);return substr($h,0,8).'-'.substr($h,8,4).'-'.substr($h,12,4).'-'.substr($h,16,4).'-'.substr($h,20); }
function manifest(): array { static $m; return $m ??= json_decode(file_get_contents(__DIR__.'/assessments.json'),true,512,JSON_THROW_ON_ERROR); }
function component(string $lesson, string $id): array {
    foreach(manifest() as $l) if($l['id']===$lesson) foreach($l['components'] as $c) if($c['id']===$id) return $c;
    fail(422,'Unknown lesson or assessment.');
}
function lesson_exists(string $id): bool { foreach(manifest() as $l)if($l['id']===$id)return true;return false; }
function fail(int $status,string $message): never { http_response_code($status);echo json_encode(['error'=>$message]);exit; }
function respond(array $data,int $status=200): never { http_response_code($status);echo json_encode($data,JSON_UNESCAPED_SLASHES);exit; }
function start_session(): void {
    $c=config();if(!is_dir($c['session_path']))mkdir($c['session_path'],0700,true);
    ini_set('session.use_strict_mode','1');ini_set('session.use_only_cookies','1');ini_set('session.gc_maxlifetime','43200');
    session_save_path($c['session_path']);session_name('csp_studio');
    session_set_cookie_params(['lifetime'=>0,'path'=>'/','secure'=>$c['secure_cookies'],'httponly'=>true,'samesite'=>'Lax']);
    session_start();
    if(isset($_SESSION['last_seen'])&&time()-$_SESSION['last_seen']>43200){$_SESSION=[];session_regenerate_id(true);}
    $_SESSION['last_seen']=time();$_SESSION['csrf']??=bin2hex(random_bytes(32));
}
function user(): ?array {
    if(!isset($_SESSION['user_id']))return null;
    $u=query('SELECT id,email,name,role,class_code,created_at FROM users WHERE id=?',[$_SESSION['user_id']])->fetch();
    return $u ?: null;
}
function require_user(array $body=[]): array {
    $u=user();if(!$u)fail(401,'Sign in to save and view your scores.');
    if(isset($body['expected_user'])&&!hash_equals($u['id'],(string)$body['expected_user']))fail(409,'The signed-in account changed. Reload this page before continuing.');
    return $u;
}
function csrf(): void {
    $token=$_SERVER['HTTP_X_CSRF_TOKEN']??'';
    if(!is_string($token)||!hash_equals($_SESSION['csrf'],$token))fail(403,'Your session expired. Reload this page and try again.');
    $origin=$_SERVER['HTTP_ORIGIN']??'';
    if($origin!==''){
        $host=parse_url($origin,PHP_URL_HOST);$port=parse_url($origin,PHP_URL_PORT);
        $originHost=$host.($port?':'.$port:'');
        if(strtolower($originHost)!==strtolower($_SERVER['HTTP_HOST']??''))fail(403,'Cross-site request blocked.');
    }
}
function throttle(string $kind,string $identity): void {
    $bucket=hash('sha256',$kind.'|'.($_SERVER['REMOTE_ADDR']??'').'|'.$identity);
    $row=query('SELECT * FROM login_limits WHERE bucket=?',[$bucket])->fetch();$time=time();
    $limit=$kind==='register'?10:15;
    if($row&&$time-(int)$row['started']<900){
        if((int)$row['hits']>=$limit)fail(429,'Too many attempts. Try again in 15 minutes.');
        query('UPDATE login_limits SET hits=hits+1 WHERE bucket=?',[$bucket]);
    }else{
        query('DELETE FROM login_limits WHERE bucket=? OR started<?',[$bucket,$time-86400]);
        query('INSERT INTO login_limits(bucket,hits,started) VALUES(?,1,?)',[$bucket,$time]);
    }
}
function summary(array $attempts, bool $archived=false): array {
    $out=[];
    foreach(manifest() as $lesson){
        if((bool)($lesson['archived']??false)!==$archived)continue;
        $required=array_values(array_filter($lesson['components'],fn($c)=>$c['required']));
        $max=array_sum(array_column($required,'max_score'));$latestPoints=0;$bestPoints=0;$answered=0;$total=0;$any=false;$anyBest=false;$finished=0;$components=[];
        foreach($lesson['components'] as $c){
            $records=array_values(array_filter($attempts,fn($a)=>$a['lesson_id']===$lesson['id']&&$a['component_id']===$c['id']));
            usort($records,fn($a,$b)=>strcmp($b['updated_at'],$a['updated_at'])?:strcmp($b['id'],$a['id']));
            $latest=$records[0]??null;
            $finals=array_values(array_filter($records,fn($a)=>(bool)$a['completed']));
            $best=$finals?max(array_map(fn($a)=>(float)$a['points'],$finals)):null;
            if($latest)$any=true;
            if($c['required']){
                $total+=$c['total_questions'];
                if($latest){$any=true;$latestPoints+=(float)$latest['points'];$answered+=(int)$latest['answered'];if($latest['completed'])$finished++;}
                if($best!==null)$anyBest=true;$bestPoints+=$best??0;
            }
            $components[]=$c+['latest'=>$latest,'best_points'=>$best,'attempt_count'=>count($records)];
        }
        if($archived&&!$any)continue;
        $out[]=['id'=>$lesson['id'],'title'=>$lesson['title'],'category'=>$lesson['category'],'path'=>$lesson['path'],
            'status'=>!$any?'not_started':($finished===count($required)?'completed':'in_progress'),
            'latest_percent'=>$any?round(100*$latestPoints/$max,1):null,
            'best_percent'=>$anyBest?round(100*$bestPoints/$max,1):null,
            'answered'=>$answered,'total'=>$total,'completed_components'=>$finished,'required_components'=>count($required),'components'=>$components];
    }
    return $out;
}
