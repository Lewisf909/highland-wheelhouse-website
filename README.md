# Highland Wheelhouse Website

A five-page website developed as a web development assessment project for Highland Wheelhouse, a bike sales, servicing and hire business in the Scottish Highlands.

The website presents bike offers, servicing prices, hire information and contact details using HTML, CSS and JavaScript.

## Pages

| Page | Content |
|---|---|
| Home | Business introduction, featured bike offers, newsletter form and opening times |
| Bikes | Three featured bikes with prices and specifications |
| Bike Servicing | Gear, brake and wheel servicing information and prices |
| Bike Hire | Hire prices, hire conditions, trail information and a photo gallery |
| Contact | Address, phone number, email address and opening times |

## Features

- Shared navigation with the current page highlighted.
- Responsive layouts that stack content on smaller screens.
- Contact enquiry popup available on every page.
- Client-side checks for empty enquiry fields and newsletter email input.
- Photo gallery on the Bike Hire page using Lightbox3.
- Shared footer inserted through JavaScript.
- Labelled form fields, image alternative text and visible keyboard focus styles.

## Technologies

- HTML5
- CSS3, including Flexbox and media queries
- JavaScript
- Lightbox3, loaded through the jsDelivr CDN

There is no build process or package installation required.

## Running Locally

1. Download and extract the project.
2. Keep the HTML files and the `css`, `js` and `images` folders together.
3. Open `index.html` in a web browser.

An internet connection is required for the external gallery library and form test endpoint.

## Project Structure

```text
├── index.html
├── bikes.html
├── bike-servicing.html
├── bike-hire.html
├── contact.html
├── css/
│   └── stylesheet.css
├── js/
│   └── script.js
└── images/
```

## Demonstration Forms

The enquiry and newsletter forms are demonstrations. Both are configured to submit entered data to `https://httpbin.org/post`, an external test endpoint.

They are not connected to an email delivery service or newsletter subscription system. Use sample details when trying them.

The website does not include online purchasing, bike booking, payment processing or a database.

## Project Status

The website source files are included. Supporting assessment documentation will be added separately.

## Acknowledgements

The Bike Hire photo gallery uses the third-party Lightbox3 library.
There was no AI usage in the creation of this project.
