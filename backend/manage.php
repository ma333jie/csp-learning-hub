<?php
declare(strict_types=1);
require __DIR__.'/bootstrap.php';
if(PHP_SAPI!=='cli'){http_response_code(404);exit;}
$command=$argv[1]??'';
if($command==='init'){initialize(db());echo "Database initialized.\n";exit;}
if($command==='reset-password'){
    $email=strtolower(trim($argv[2]??''));
    $existing=query('SELECT id FROM users WHERE email=?',[$email])->fetch();
    if(!$existing){fwrite(STDERR,"Account not found.\n");exit(1);}
    $password=bin2hex(random_bytes(10));
    query('UPDATE users SET password_hash=? WHERE id=?',[password_hash($password,PASSWORD_DEFAULT),$existing['id']]);
    echo "Temporary password: $password\nAsk the user to sign in and change it on the Account page.\n";exit;
}
if($command==='teacher'){
    $email=strtolower(trim($argv[2]??''));$name=trim($argv[3]??'Teacher');$class=strtoupper(trim($argv[4]??''));
    if(!filter_var($email,FILTER_VALIDATE_EMAIL)||strlen($email)>190||strlen($name)<2||strlen($name)>80||!preg_match('/^[A-Z0-9_-]{1,40}$/',$class)){fwrite(STDERR,"Usage: php backend/manage.php teacher teacher@example.com 'Teacher name' CLASS_CODE\n");exit(1);}
    initialize(db());
    $existing=query('SELECT id FROM users WHERE email=?',[$email])->fetch();
    if($existing){query("UPDATE users SET role='teacher',class_code=? WHERE id=?",[$class,$existing['id']]);echo "Existing user assigned as teacher for $class.\n";exit;}
    $password=bin2hex(random_bytes(8));query('INSERT INTO users(id,email,name,password_hash,role,class_code,created_at) VALUES(?,?,?,?,?,?,?)',[uuid(),$email,$name,password_hash($password,PASSWORD_DEFAULT),'teacher',$class,now()]);
    echo "Teacher created for $class. Temporary password: $password\nSign in and change this password on the Account page.\n";exit;
}
fwrite(STDERR,"Commands: init | teacher EMAIL NAME CLASS_CODE | reset-password EMAIL\n");exit(1);
