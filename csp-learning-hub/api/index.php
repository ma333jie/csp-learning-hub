<?php
declare(strict_types=1);
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, private');
header('X-Content-Type-Options: nosniff');
header('X-Frame-Options: SAMEORIGIN');
require dirname(__DIR__,2).'/backend/bootstrap.php';
try {
    start_session();
    $action=$_GET['action']??'session';$method=$_SERVER['REQUEST_METHOD'];
    $body=[];
    if($method==='POST'){
        if((int)($_SERVER['CONTENT_LENGTH']??0)>300000)fail(413,'Request too large.');
        $raw=file_get_contents('php://input');
        try{$body=json_decode($raw,true,512,JSON_THROW_ON_ERROR);}catch(Throwable){fail(400,'Invalid JSON request.');}
        if(!is_array($body))fail(400,'Invalid request.');
        csrf();
    }
    if($action==='session'&&$method==='GET')respond(['user'=>user(),'csrf'=>$_SESSION['csrf'],'backend'=>true]);
    if(in_array($action,['register','login'],true)&&$method==='POST'){
        $email=strtolower(trim((string)($body['email']??'')));$password=(string)($body['password']??'');
        if(!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($email)>190)fail(422,'Enter a valid email address.');
        throttle($action,$email);if($action==='register')throttle('register','all-addresses');
        if($action==='register'){
            $name=trim((string)($body['name']??''));$class=strtoupper(trim((string)($body['class_code']??'')));
            if(strlen($name)<2||strlen($name)>80)fail(422,'Name must contain 2–80 characters.');
            if(strlen($password)<10||strlen($password)>72)fail(422,'Use a password with 10–72 bytes.');
            if(!preg_match('/^[A-Z0-9_-]{0,40}$/',$class))fail(422,'Class code may use letters, numbers, hyphens and underscores.');
            if(query('SELECT id FROM users WHERE email=?',[$email])->fetch())fail(409,'This email is already registered. Sign in instead.');
            $id=uuid();
            try{query('INSERT INTO users(id,email,name,password_hash,role,class_code,created_at) VALUES(?,?,?,?,?,?,?)',[$id,$email,$name,password_hash($password,PASSWORD_DEFAULT),'student',$class,now()]);}
            catch(PDOException $e){if(in_array((string)$e->getCode(),['23000','19']))fail(409,'This email is already registered.');throw $e;}
        }else{
            $record=query('SELECT id,password_hash FROM users WHERE email=?',[$email])->fetch();
            if(!$record||!password_verify($password,$record['password_hash'])){if(!$record)password_verify($password,'$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2uheWG/igi.');fail(401,'Email or password is incorrect.');}
            $id=$record['id'];
            if(password_needs_rehash($record['password_hash'],PASSWORD_DEFAULT))query('UPDATE users SET password_hash=? WHERE id=?',[password_hash($password,PASSWORD_DEFAULT),$id]);
        }
        session_regenerate_id(true);$_SESSION['user_id']=$id;$_SESSION['csrf']=bin2hex(random_bytes(32));
        respond(['user'=>user(),'csrf'=>$_SESSION['csrf']],$action==='register'?201:200);
    }
    if($action==='logout'&&$method==='POST'){
        $_SESSION=[];session_regenerate_id(true);$_SESSION['csrf']=bin2hex(random_bytes(32));respond(['user'=>null,'csrf'=>$_SESSION['csrf']]);
    }
    if($action==='password'&&$method==='POST'){
        $u=require_user($body);$hash=query('SELECT password_hash FROM users WHERE id=?',[$u['id']])->fetchColumn();
        if(!password_verify((string)($body['current_password']??''),$hash))fail(422,'Your current password is incorrect.');
        $password=(string)($body['new_password']??'');if(strlen($password)<10||strlen($password)>72)fail(422,'Use a password with 10–72 bytes.');
        query('UPDATE users SET password_hash=? WHERE id=?',[password_hash($password,PASSWORD_DEFAULT),$u['id']]);session_regenerate_id(true);respond(['ok'=>true]);
    }
    if($action==='progress'){
        $u=require_user($body);$lesson=(string)($method==='GET'?($_GET['lesson']??''):($body['lesson_id']??''));
        if(!lesson_exists($lesson))fail(422,'Unknown lesson.');
        if($method==='GET'){
            $row=query('SELECT state_json,updated_at FROM progress WHERE user_id=? AND lesson_id=?',[$u['id'],$lesson])->fetch();
            respond(['user_id'=>$u['id'],'state'=>$row?json_decode($row['state_json'],true):new stdClass(),'updated_at'=>$row['updated_at']??null]);
        }
        if($method!=='POST')fail(405,'Method not allowed.');
        $state=$body['state']??null;if(!is_array($state)||count($state)>35)fail(422,'Invalid progress snapshot.');
        foreach($state as $k=>$v)if(!is_string($k)||strlen($k)>100||!is_string($v))fail(422,'Invalid progress value.');
        $json=json_encode($state);if(strlen($json)>240000)fail(422,'Progress snapshot is too large. Download large code files instead.');
        $mysql=db()->getAttribute(PDO::ATTR_DRIVER_NAME)==='mysql';
        $sql='INSERT INTO progress(user_id,lesson_id,state_json,updated_at) VALUES(?,?,?,?) '.($mysql?'ON DUPLICATE KEY UPDATE state_json=VALUES(state_json),updated_at=VALUES(updated_at)':'ON CONFLICT(user_id,lesson_id) DO UPDATE SET state_json=excluded.state_json,updated_at=excluded.updated_at');
        query($sql,[$u['id'],$lesson,$json,now()]);respond(['ok'=>true,'saved_at'=>now()]);
    }
    if($action==='attempt'&&$method==='POST'){
        $u=require_user($body);$id=(string)($body['id']??'');
        if(!preg_match('/^[a-f0-9-]{36}$/',$id))fail(422,'Invalid attempt identifier.');
        $lesson=(string)($body['lesson_id']??'');$cid=(string)($body['component_id']??'');$c=component($lesson,$cid);
        $points=$body['points']??null;$max=$body['max_points']??null;$answered=$body['answered']??null;$total=$body['total']??null;$revision=$body['revision']??null;$done=$body['completed']??false;
        if(!is_numeric($points)||!is_numeric($max)||!is_finite((float)$points)||(float)$max!==(float)$c['max_score']||(float)$points<0||(float)$points>(float)$max)fail(422,'Invalid score or denominator.');
        if(!is_int($answered)||!is_int($total)||$total!==$c['total_questions']||$answered<0||$answered>$total||!is_int($revision)||$revision<1||!is_bool($done)||($done&&$answered!==$total))fail(422,'Invalid completion data.');
        $existing=query('SELECT * FROM attempts WHERE id=?',[$id])->fetch();
        if($existing&&($existing['user_id']!==$u['id']||$existing['lesson_id']!==$lesson||$existing['component_id']!==$cid))fail(409,'Attempt identity conflict.');
        if($existing&&(int)$existing['revision']>=$revision)respond(['ok'=>true,'duplicate'=>true,'saved_at'=>$existing['updated_at']]);
        $time=now();
        if($existing)query('UPDATE attempts SET points=?,max_points=?,answered=?,total=?,completed=?,revision=?,updated_at=? WHERE id=? AND revision<?',[(float)$points,(float)$max,$answered,$total,(int)$done,$revision,$time,$id,$revision]);
        else{try{query('INSERT INTO attempts(id,user_id,lesson_id,component_id,points,max_points,answered,total,completed,revision,created_at,updated_at) VALUES(?,?,?,?,?,?,?,?,?,?,?,?)',[$id,$u['id'],$lesson,$cid,(float)$points,(float)$max,$answered,$total,(int)$done,$revision,$time,$time]);}catch(PDOException $e){if(in_array((string)$e->getCode(),['23000','19']))fail(409,'Attempt already exists; retry the save.');throw $e;}}
        respond(['ok'=>true,'saved_at'=>$time]);
    }
    if($action==='scores'&&$method==='GET'){
        $u=require_user();$rows=query('SELECT * FROM attempts WHERE user_id=? ORDER BY updated_at DESC,id DESC',[$u['id']])->fetchAll();
        respond(['lessons'=>summary($rows),'archived_lessons'=>summary($rows,true),'attempts'=>$rows]);
    }
    if($action==='teacher'&&$method==='GET'){
        $u=require_user();if($u['role']!=='teacher')fail(403,'Teacher access is required.');
        if($u['class_code']==='')fail(403,'Assign a class code to this teacher before viewing class scores.');
        $students=query("SELECT id,name,email,class_code FROM users WHERE role='student' AND class_code=? ORDER BY name",[$u['class_code']])->fetchAll();
        $records=query("SELECT a.* FROM attempts a JOIN users u ON u.id=a.user_id WHERE u.role='student' AND u.class_code=? ORDER BY a.updated_at DESC",[$u['class_code']])->fetchAll();
        foreach($students as &$student){$own=array_values(array_filter($records,fn($a)=>$a['user_id']===$student['id']));$student['lessons']=summary($own);$student['archived_lessons']=summary($own,true);}
        respond(['class_code'=>$u['class_code'],'students'=>$students]);
    }
    fail(404,'Endpoint not found.');
} catch(Throwable $e) {
    error_log('CSP Studio: '.$e->getMessage());
    fail(503,'The account service is unavailable. Please try again later.');
}
