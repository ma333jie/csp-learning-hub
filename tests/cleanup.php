<?php
/* Only synthetic local test data; never enabled against production. */
require dirname(__DIR__).'/backend/bootstrap.php';
if(PHP_SAPI!=='cli'||config()['environment']!=='development'){fwrite(STDERR,"Local development only.\n");exit(1);}
query("DELETE FROM users WHERE email LIKE 'csp-test-%@example.test'");
query('DELETE FROM login_limits');
echo "Synthetic local test accounts removed.\n";
