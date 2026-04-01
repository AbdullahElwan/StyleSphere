<?php
// pages/login/logout.php
session_start();
session_unset();
session_destroy();

header("Location: ../../pages/home/home.html");
exit();
?>
