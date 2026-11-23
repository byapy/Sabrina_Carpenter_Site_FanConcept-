<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300..700;1,300..700&family=Playfair+Display:ital,wght@0,400..900;1,400..900&display=swap" rel="stylesheet">
    <link rel="shortcut icon" href="src/icons/favicon.webp" type="image/x-icon">
    <link rel="stylesheet" href="styles/output.css">
    <link rel="stylesheet" href="styles/style.css">
    <title>Sabrina Carpenter - Gallery</title>
</head>
<body class="bg-black">
<?php
    include 'layouts/navbar.php';
?>
<main class="main-galeria">
    <section class="images-gallery">

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-1.jpg" alt="imagen1">
        </figure>

        <figure class=" gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-2.jpg" alt="imagen2">
        </figure>

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-3.jpg" alt="imagen2">
        </figure>

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-4.jpg" alt="imagen2">
        </figure>

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-5.jpg" alt="imagen2">
        </figure>

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-6.jpg" alt="imagen1">
        </figure>

        <figure class=" gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-7.jpg" alt="imagen2">
        </figure>

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-8.jpg" alt="imagen2">
        </figure>

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-9.jpg" alt="imagen2">
        </figure>

        <figure class="gallery-item mb-4">
            <img src="./src/images/gallery/sabrina-10.jpg" alt="imagen2">
        </figure>

        

        

    </section>
</main>
<script src="js/vendor/gsap.min.js"></script>
<script src="js/vendor/ScrollSmoother.min.js"></script>
<script src="js/vendor/ScrollTrigger.min.js"></script>
<script src="js/vendor/masonry.pkgd.min.js"></script>
<script src="js/vendor/imagesloaded.pkgd.min.js"></script>
<script type="module" src="js/navigation.js"></script>
<script type="module" src="js/gallery.js"></script>
</body>
</html>