<?php
$path=parse_url($_SERVER['REQUEST_URI'],PHP_URL_PATH);
if(preg_match('#^/(backend|tests|teaching-materials|student-lottery)(/|$)#',$path)||str_contains($path,'..')){http_response_code(404);exit;}
return false;
