<?php

declare(strict_types=1);

const CLOUDINARY_CLOUD_NAME = 'xcqlvmjv';

function cloudinaryImage(
    string $publicId,
    string $transformations = 'f_auto,q_auto'
): string {
    $cloud = CLOUDINARY_CLOUD_NAME;

    return sprintf(
        'https://res.cloudinary.com/%s/image/upload/%s/%s',
        $cloud,
        $transformations,
        $publicId
    );
}
