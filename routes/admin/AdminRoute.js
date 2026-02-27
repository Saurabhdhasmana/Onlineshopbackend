const express = require('express');
const colorRoute = require('./ColorRoute');
const materialRoute = require('./MaterialRoute');
const faqRoute = require('./FaqRoute')
const countryRoute = require('./CountryRoute')
const categoryRoute = require('./CategoryRoute');
const subcategoryRoute = require('./SubcategoryRoute');
const subsubCategoryRoute = require('./SubSubcategoryRoute');
const SliderRoute = require('./SliderRoute');
const whychooseRoute = require('./WhychooseRoute');
const productRoute = require('./ProductRoute');

let adminRoute = express.Router();

adminRoute.use("/color", colorRoute);
adminRoute.use("/material", materialRoute);
adminRoute.use("/faq", faqRoute);
adminRoute.use("/country", countryRoute);
adminRoute.use("/category", categoryRoute);
adminRoute.use("/subcategory", subcategoryRoute);
adminRoute.use("/subsubcategory", subsubCategoryRoute);
adminRoute.use("/slider", SliderRoute);
adminRoute.use("/whychoose", whychooseRoute);
adminRoute.use("/product", productRoute);

module.exports = adminRoute;