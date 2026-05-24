<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use App\Models\User;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        User::updateOrCreate(
            ['email' => 'admin@novashop.test'],
            [
                'name' => 'Nova Admin',
                'password' => 'password',
                'role' => 'admin',
            ],
        );

        User::updateOrCreate(
            ['email' => 'user@novashop.test'],
            [
                'name' => 'Client Premium',
                'password' => 'password',
                'role' => 'user',
            ],
        );

        $catalog = [
            'Littérature' => [
                [
                    'name' => 'L\'Ombre du Vent',
                    'description' => 'Un voyage mystérieux dans la Barcelone d\'après-guerre. Un chef-d\'œuvre de narration.',
                    'price' => 45,
                    'stock' => 10,
                    'image_path' => 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800&q=80',
                ],
                [
                    'name' => 'Le Petit Prince',
                    'description' => 'Une édition collector reliée en cuir du conte philosophique de Saint-Exupéry.',
                    'price' => 75,
                    'stock' => 5,
                    'image_path' => 'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800&q=80',
                ],
            ],
            'Art & Design' => [
                [
                    'name' => 'Bauhaus Masterpieces',
                    'description' => 'Livre d\'art grand format explorant l\'influence du mouvement Bauhaus sur le design moderne.',
                    'price' => 120,
                    'stock' => 8,
                    'image_path' => 'https://images.unsplash.com/photo-1541963463532-d68292c34b19?w=800&q=80',
                ],
                [
                    'name' => 'Visionary Architecture',
                    'description' => 'Un recueil des structures les plus audacieuses du 21ème siècle.',
                    'price' => 95,
                    'stock' => 12,
                    'image_path' => 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=800&q=80',
                ],
            ],
            'Histoire' => [
                [
                    'name' => 'Sapiens',
                    'description' => 'Une brève histoire de l\'humanité, de l\'âge de pierre à aujourd\'hui.',
                    'price' => 38,
                    'stock' => 20,
                    'image_path' => 'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=800&q=80',
                ],
            ],
        ];

        foreach ($catalog as $categoryName => $products) {
            $category = Category::firstOrCreate(['name' => $categoryName]);

            foreach ($products as $product) {
                Product::updateOrCreate(
                    ['name' => $product['name']],
                    [...$product, 'category_id' => $category->id],
                );
            }
        }
    }
}
