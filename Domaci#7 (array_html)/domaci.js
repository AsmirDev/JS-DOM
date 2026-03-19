let ads = [
    {
        title: "Skoda octavia 2014",
        price: 9950,
        image: "https://www.carmagazine.co.uk/car-reviews/skoda/skoda-octavia-16-tdi-elegance-2014-review/",
    },
    {
        title: "Audi A4",
        price: 8000,
        image: "https://www.autozubak.hr/audi-rabljena-vozila/audi-a4/",
    }
];

for (let i = 0; i < ads.length; i++) {
    document.getElementById("products").innerHTML +=
        `<div>${ads[i].title}, ${ads[i].price}, ${ads[i].image}</div>`;
}


