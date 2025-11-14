
<!doctype html>
<html lang="en">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Log In</title>
    <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-QWTKZyjpPEjISv5WaRU9OFeRpok6YctnYmDr5pNlyT2bRjXh0JMhjY6hW+ALEwIH" crossorigin="anonymous">
    <link rel="stylesheet" href="logIn.css">
</head>
<body>

<?php
session_start();

// Database connection
$servername = "localhost";
$username = "root";
$password = "";
$dbname = "users";

$conn = mysqli_connect($servername, $username, $password, $dbname);

// Login functionality
if(isset($_POST['login'])) {
    $email = $_POST['email'];
    $password = $_POST['password'];

    $sql = "SELECT * FROM users WHERE email='$email' AND password='$password'";
    $result = mysqli_query($conn, $sql);

    if(mysqli_num_rows($result) == 1) {
        $_SESSION['email'] = $email;
        header('Location: SeroMine.html');
    } else {
        echo "Incorrect email or password";
    }
}

// Sign up functionality
if(isset($_POST['signup'])) {
    $name = $_POST['name'];
    $email = $_POST['email'];
    $password = $_POST['password'];

    $sql = "INSERT INTO users (name, email, password) VALUES ('$name', '$email', '$password')";
    
    if(mysqli_query($conn, $sql)) {
        echo "Sign up successful!";
    } else {
        echo "Error: " . $sql . "<br>" . mysqli_error($conn);
    }
}

mysqli_close($conn);
?>

<div class="container">
<div class="wrapper">
    <div class="card-switch">
        <label class="switch">
           <input class="toggle" type="checkbox">
           <span class="slider"></span>
           <span class="card-side"></span>
           <div class="flip-card__inner">
              <div class="flip-card__front">
                 <div class="title">Log in</div>
                 <form action="" method="POST" class="flip-card__form">
                    <input type="text" placeholder="Email" name="email" class="flip-card__input">
                    <input type="password" placeholder="Password" name="password" class="flip-card__input">
                    <input type="submit" name="login" value="Login">

                 </form>
              </div>
              <div class="flip-card__back">
                 <div class="title">Sign up</div>
                 <form action="" method="POST" class="flip-card__form">
                    <input type="text" placeholder="Name" name="name"class="flip-card__input">
                    <input type="text" placeholder="Email" name="email" class="flip-card__input">
                    <input type="password" placeholder="Password" name="password" class="flip-card__input">
                    <input type="submit" name="signup" value="Register">
                 </form>
              </div>
           </div>
        </label>
    </div>   
</div>
</div>
<script src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/js/bootstrap.bundle.min.js" integrity="sha384-YvpcrYf0tY3lHB60NNkmXc5s9fDVZLESaAA55NDzOxhy9GkcIdslK1eN7N6jIeHz" crossorigin="anonymous"></script>
</body>
</html>







