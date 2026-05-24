<!DOCTYPE html>
<html lang="{{ str_replace('_', '-', app()->getLocale()) }}">
    <head>
       public function home() {
    $products = Product::latest()->take(8)->get();
    $categories = Category::all();

    return view('home', compact('products', 'categories'));
}
</html>
