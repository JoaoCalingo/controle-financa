<?php

header('Access-Control-Allow-Headers-Type');
header('Access-Control-Allow-Methods: GET, POST');
header('Access-Control-Allow-Origin: *');


echo json_encode($_POST);
echo "ola";

?>