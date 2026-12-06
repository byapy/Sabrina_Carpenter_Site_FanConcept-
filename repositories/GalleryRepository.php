<?php

declare(strict_types=1);

require_once __DIR__ . '/../config/cloudinary.php';

final class GalleryRepository
{
    public static function getGalleryImages(): array
    {
        $images = [];

        for ($i = 1; $i <= 20; $i++) {
            $images[] = [
                'src' => cloudinaryImage("sabrina-{$i}", 'f_auto,q_auto,c_limit,w_1000'),
                'alt' => "Sabrina Carpenter - Gallery image {$i}",
            ];
        }

        return $images;
    }
}
