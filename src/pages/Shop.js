// import React, { useState, useContext, useMemo } from "react";
// import { WishlistContext } from "../context/WishlistContext";
// import { CartContext } from "../context/CartContext";
// import { FaShoppingCart, FaHeart, FaRegHeart, FaFilter } from "react-icons/fa";
// import "./Shop.css";

import React, { useState, useMemo, useContext } from "react";
import { FaFilter, FaShoppingCart, FaHeart, FaRegHeart, FaStar } from "react-icons/fa";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
//import products from "../data/products"; // your product list
import "./Shop.css"; 
/* SOFA imports */
import sofa1 from "../images/sofa1.jpeg";
import sofa2 from "../images/sofa2.jpeg";
import sofa3 from "../images/sofa3.jpeg";
import sofa4 from "../images/sofa4.jpeg";
import sofa5 from "../images/sofa5.jpeg";
import sofa6 from "../images/sofa6.jpeg";
import sofa7 from "../images/sofa7.jpeg";
import sofa8 from "../images/sofa8.jpeg";
import sofa9 from "../images/sofa9.jpeg";
import sofa10 from "../images/sofa10.jpeg";
import sofa11 from "../images/sofa11.jpeg";
import sofa12 from "../images/sofa12.jpeg";
import sofa13 from "../images/sofa13.jpeg";
import sofa14 from "../images/sofa14.jpeg";
import sofa15 from "../images/sofa15.jpeg";
import sofa16 from "../images/sofa16.jpeg";

/* CHAIR imports */
import chair1 from "../images/chair1.jpeg";
import chair2 from "../images/chair2.jpeg";
import chair3 from "../images/chair3.jpeg";
import chair4 from "../images/chair4.jpeg";
import chair5 from "../images/chair5.jpeg";
import chair6 from "../images/chair6.jpeg";
import chair7 from "../images/chair7.jpeg";
import chair8 from "../images/chair8.jpeg";
import chair9 from "../images/chair9.jpeg";
import chair40 from "../images/chair40.jpeg";
import chair11 from "../images/chair11.jpeg";
import chair12 from "../images/chair12.jpeg";
import chair13 from "../images/chair13.jpeg";
import chair14 from "../images/chair14.jpeg";
import chair15 from "../images/chair15.jpeg";
import chair16 from "../images/chair16.jpeg";

/* WALL DECOR imports (use filename walldecorX.jpg) */
import wall1 from "../images/wall1.jpeg";
import wall2 from "../images/wall2.jpeg";
import wall3 from "../images/wall3.jpeg";
import wall4 from "../images/wall4.jpeg";
import wall5 from "../images/wall5.jpeg";
import wall6 from "../images/wall6.jpeg";
import wall7 from "../images/wall7.jpeg";
import wall8 from "../images/wall8.jpeg";
import wall9 from "../images/wall9.jpeg";
import wall10 from "../images/wall10.jpeg";
import wall11 from "../images/wall11.jpeg";
import wall12 from "../images/wall12.jpeg";
import wall13 from "../images/wall13.jpeg";
import wall14 from "../images/wall14.jpeg";
import wall15 from "../images/wall15.jpeg";
// /import wall16 from "../images/wall16.jpeg";

/* SHELF imports */
import shelf1 from "../images/shelf1.jpeg";
import shelf2 from "../images/shelf2.jpeg";
import shelf3 from "../images/shelf3.jpeg";
import shelf4 from "../images/shelf4.jpeg";
import shelf5 from "../images/shelf5.jpeg";
import shelf6 from "../images/shelf6.jpeg";
import shelf7 from "../images/shelf7.jpeg";
import shelf8 from "../images/shelf8.jpeg";
import shelf9 from "../images/shelf9.jpeg";
import shelf10 from "../images/shelf10.jpeg";
//import shelf11 from "../images/shelf11.jpeg";
import shelf12 from "../images/shelf12.jpeg";
import shelf13 from "../images/shelf13.jpeg";
import shelf14 from "../images/shelf14.jpeg";
import shelf15 from "../images/shelf15.jpeg";
//import shelf16 from "../images/shelf16.jpeg";

/* OTTOMAN imports */
import otto1 from "../images/otto1.jpeg";
import otto2 from "../images/otto2.jpeg";
import otto3 from "../images/otto3.jpeg";
import otto4 from "../images/otto4.jpeg";
import otto5 from "../images/otto5.jpeg";
import otto6 from "../images/otto6.jpeg";
import otto7 from "../images/otto7.jpeg";
import otto8 from "../images/otto8.jpeg";
import otto9 from "../images/otto9.jpeg";
import otto10 from "../images/otto10.jpeg";
import otto11 from "../images/otto11.jpeg";
import otto12 from "../images/otto12.jpeg";
import otto13 from "../images/otto13.jpeg";
import otto14 from "../images/otto14.jpeg";
import otto15 from "../images/otto15.jpeg";
import otto16 from "../images/otto16.jpeg";

/* PLANTS imports */
import plant1 from "../images/plant1.jpeg";
import plant2 from "../images/plant2.jpeg";
import plant3 from "../images/plant3.jpeg";
import plant4 from "../images/plant4.jpeg";
import plant5 from "../images/plant5.jpeg";
import plant6 from "../images/plant6.jpeg";
import plant7 from "../images/plant7.jpeg";
import plant8 from "../images/plant8.jpeg";
import plant9 from "../images/plant9.jpeg";
import plant10 from "../images/plant10.jpeg";
import plant11 from "../images/plant11.jpeg";
import plant12 from "../images/plant12.jpeg";
import plant13 from "../images/plant13.jpeg";
import plant14 from "../images/plant14.jpeg";
import plant15 from "../images/plant15.jpeg";
import plant16 from "../images/plant16.jpeg";

/* LAMP imports */
import lamp1 from "../images/lamp1.jpeg";
import lamp2 from "../images/lamp2.jpeg";
import lamp3 from "../images/lamp3.jpeg";
import lamp4 from "../images/lamp4.jpeg";
import lamp5 from "../images/lamp5.jpeg";
import lamp6 from "../images/lamp6.jpeg";
import lamp7 from "../images/lamp7.jpeg";
import lamp8 from "../images/lamp8.jpeg";
import lamp9 from "../images/lamp9.jpeg";
import lamp25 from "../images/lamp25.jpeg";
import lamp30 from "../images/lamp30.jpeg";
import lamp12 from "../images/lamp12.jpeg";
import lamp13 from "../images/lamp13.jpeg";
import lamp14 from "../images/lamp14.jpeg";
import lamp15 from "../images/lamp15.jpeg";
import lamp16 from "../images/lamp16.jpeg";

/* MIRROR imports */
//import mirror1 from "../images/mirror1.jpeg";
import mirror2 from "../images/mirror2.jpeg";
import mirror3 from "../images/mirror3.jpeg";
import mirror4 from "../images/mirror4.jpeg";
import mirror5 from "../images/mirror5.jpeg";
import mirror6 from "../images/mirror6.jpeg";
import mirror7 from "../images/mirror7.jpeg";
import mirror8 from "../images/mirror8.jpeg";
import mirror9 from "../images/mirror9.jpeg";
import mirror10 from "../images/mirror10.jpeg";
import mirror11 from "../images/mirror11.jpeg";
import mirror12 from "../images/mirror12.jpeg";
import mirror13 from "../images/mirror13.jpeg";
import mirror14 from "../images/mirror14.jpeg";
import mirror15 from "../images/mirror15.jpeg";
import mirror16 from "../images/mirror16.jpeg";

/* SWING imports */
import swing1 from "../images/swing1.jpeg";
import swing2 from "../images/swing2.jpeg";
import swing3 from "../images/swing3.jpeg";
import swing4 from "../images/swing4.jpeg";
import swing5 from "../images/swing5.jpeg";
import swing6 from "../images/swing6.jpeg";
import swing7 from "../images/swing7.jpeg";
import swing8 from "../images/swing8.jpeg";
import swing9 from "../images/swing9.jpeg";
import swing10 from "../images/swing10.jpeg";
import swing11 from "../images/swing11.jpeg";
import swing12 from "../images/swing12.jpeg";
import swing13 from "../images/swing13.jpeg";
import swing14 from "../images/swing14.jpeg";
import swing15 from "../images/swing15.jpeg";
import swing16 from "../images/swing16.jpeg";

/* TABLE imports */
import wood1 from "../images/wood1.jpeg";
import wood2 from "../images/wood2.jpeg";
import wood3 from "../images/wood3.jpeg";
import wood4 from "../images/wood4.jpeg";
import wood5 from "../images/wood5.jpeg";
import wood6 from "../images/wood6.jpeg";
import wood7 from "../images/wood7.jpeg";
import wood8 from "../images/wood8.jpeg";
import wood9 from "../images/wood9.jpeg";
import wood10 from "../images/wood10.jpeg";
import wood11 from "../images/wood11.jpeg";
import wood12 from "../images/wood12.jpeg";
import wood13 from "../images/wood13.jpeg";
import wood14 from "../images/wood14.jpeg";
import wood15 from "../images/wood15.jpeg";
//import table16 from "../images/wood16.jpeg";


  const products = [
  /* -------- SOFA (1-16) -------- */
  { id: 1, name: "Velvet Chesterfield Sofa", category: "sofa", price: 18500, image: sofa1, rating: 4.3 },
  { id: 2, name: "Linen Sectional Sofa", category: "sofa", price: 24000, image: sofa2, rating: 4.7 },
  { id: 3, name: "Mid-Century Modern Sofa", category: "sofa", price: 19800, image: sofa3, rating: 3.9 },
  { id: 4, name: "Leather Recliner Sofa", category: "sofa", price: 28500, image: sofa4, rating: 5.0 },
  { id: 5, name: "Scandinavian Two-Seater Sofa", category: "sofa", price: 16500, image: sofa5, rating: 4.0 },
  { id: 6, name: "Contemporary Corner Sofa", category: "sofa", price: 32000, image: sofa6, rating: 4.8 },
  { id: 7, name: "Tufted Fabric Sofa", category: "sofa", price: 17200, image: sofa7, rating: 3.8 },
  { id: 8, name: "Convertible Sofa Bed", category: "sofa", price: 21000, image: sofa8, rating: 5.0 },
  { id: 9, name: "Boho Rattan Sofa", category: "sofa", price: 15400, image: sofa9, rating: 4.1 },
  { id: 10, name: "Classic Rolled-Arm Sofa", category: "sofa", price: 19950, image: sofa10, rating: 4.4 },
  { id: 11, name: "Modern Low-Profile Sofa", category: "sofa", price: 17900, image: sofa11, rating: 5.0 },
  { id: 12, name: "Plush Velvet Loveseat", category: "sofa", price: 14500, image: sofa12, rating: 4.2 },
  { id: 13, name: "Eco-Friendly Hemp Sofa", category: "sofa", price: 16200, image: sofa13, rating: 4.0 },
  { id: 14, name: "Modular Sofa System", category: "sofa", price: 35500, image: sofa14, rating: 4.6 },
  { id: 15, name: "High-Back Sofa", category: "sofa", price: 21500, image: sofa15, rating: 4.1 },
  { id: 16, name: "Pocket-Sprung Sofa", category: "sofa", price: 23800, image: sofa16, rating: 5.0 },

  /* -------- CHAIR (17-32) -------- */
  { id: 17, name: "Mid-Century Armchair", category: "chair", price: 6200, image: chair1, rating: 4.0 },
  { id: 18, name: "Windsor Dining Chair", category: "chair", price: 4200, image: chair2, rating: 3.8 },
  { id: 19, name: "Ergonomic Office Chair", category: "chair", price: 7700, image: chair3, rating: 4.3 },
  { id: 20, name: "Accent Barrel Chair", category: "chair", price: 5400, image: chair4, rating: 4.1 },
  { id: 21, name: "Rocking Recliner Chair", category: "chair", price: 8800, image: chair5, rating: 4.6 },
  { id: 22, name: "Rattan Patio Chair", category: "chair", price: 3900, image: chair6, rating: 5.0 },
  { id: 23, name: "Upholstered Dining Chair", category: "chair", price: 4700, image: chair7, rating: 4.0 },
  { id: 24, name: "Leather Executive Chair", category: "chair", price: 9800, image: chair8, rating: 4.4 },
  { id: 25, name: "Foldable Bistro Chair", category: "chair", price: 2200, image: chair9, rating: 5.0 },
  { id: 26, name: "Swivel Accent Chair", category: "chair", price: 6300, image: chair40, rating: 4.2 },
  { id: 27, name: "Cane Seat Chair", category: "chair", price: 3500, image: chair11, rating: 5.0 },
  { id: 28, name: "Outdoor Stackable Chair", category: "chair", price: 2800, image: chair12, rating: 3.9 },
  { id: 29, name: "Velvet Dining Chair", category: "chair", price: 5200, image: chair13, rating: 5.0 },
  { id: 30, name: "Padded Study Chair", category: "chair", price: 4600, image: chair14, rating: 4.0 },
  { id: 31, name: "Sling Lounge Chair", category: "chair", price: 7100, image: chair15, rating: 4.3 },
  { id: 32, name: "Classic Bentwood Chair", category: "chair", price: 3300, image: chair16, rating: 5.0 },

  /* -------- WALL DECOR (33-48) -------- */
  { id: 33, name: "Abstract Canvas Triptych", category: "wall-decor", price: 7200, image: wall1, rating: 4.2 },
  { id: 34, name: "Handcrafted Wooden Panel Art", category: "wall-decor", price: 6400, image: wall2, rating: 4.0 },
  { id: 35, name: "Large Framed Landscape Print", category: "wall-decor", price: 9800, image: wall3, rating: 4.5 },
  { id: 36, name: "Minimalist Line Art Set", category: "wall-decor", price: 4300, image: wall4, rating: 3.8 },
  { id: 37, name: "Metal Geometric Wall Sculpture", category: "wall-decor", price: 8400, image: wall5, rating: 4.3 },
  { id: 38, name: "Boho Macramé Wall Hanging", category: "wall-decor", price: 2900, image: wall6, rating: 5.0 },
  { id: 39, name: "Antique Map Print", category: "wall-decor", price: 5200, image: wall7, rating: 5.0 },
  { id: 40, name: "Vintage Poster Collection", category: "wall-decor", price: 3600, image: wall8, rating: 3.8 },
  { id: 41, name: "Mirrored Wall Panels", category: "wall-decor", price: 11200, image: wall9, rating: 4.6 },
  { id: 42, name: "Ceramic Plate Wall Set", category: "wall-decor", price: 4700, image: wall10, rating: 5.0 },
  { id: 43, name: "Framed Botanical Prints", category: "wall-decor", price: 4100, image: wall11, rating: 3.9 },
  { id: 44, name: "3D Wood Art Panels", category: "wall-decor", price: 9900, image: wall12, rating: 4.4 },
  { id: 45, name: "Sunburst Metal Mirror (Decor)", category: "wall-decor", price: 7400, image: wall13, rating: 4.1 },
  { id: 46, name: "Custom Name Wooden Sign", category: "wall-decor", price: 2600, image: wall14, rating: 5.0 },
  { id: 47, name: "Rustic Pallet Art", category: "wall-decor", price: 3300, image: wall15, rating: 3.8 },
  // { id: 48, name: "Gallery Frame Set (5 pcs)", category: "wall-decor", price: 6800, image: wall16, rating: 4.0 },

  /* -------- SHELF (49-64) -------- */
  { id: 49, name: "Floating Wall Shelf Set", category: "shelf", price: 4200, image: shelf1, rating: 4.0 },
  { id: 50, name: "Industrial Pipe Shelf", category: "shelf", price: 7600, image: shelf2, rating: 4.4 },
  { id: 51, name: "Corner Ladder Shelf", category: "shelf", price: 5400, image: shelf3, rating: 3.9 },
  { id: 52, name: "Glass Display Shelf", category: "shelf", price: 9800, image: shelf4, rating: 4.5 },
  { id: 53, name: "Solid Oak Book Shelf", category: "shelf", price: 11200, image: shelf5, rating: 4.6 },
  { id: 54, name: "Modular Cube Shelving", category: "shelf", price: 6500, image: shelf6, rating: 4.0 },
  { id: 55, name: "Reclaimed Wood Shelf", category: "shelf", price: 7000, image: shelf7, rating: 5.0 },
  { id: 56, name: "Corner Floating Shelves", category: "shelf", price: 3600, image: shelf8, rating: 5.0 },
  { id: 57, name: "Display Cabinet Shelf", category: "shelf", price: 14800, image: shelf9, rating: 4.5 },
  { id: 58, name: "Wall-Mounted Spice Rack Shelf", category: "shelf", price: 2900, image: shelf10, rating: 3.8 },
  // { id: 59, name: "Adjustable Height Shelf", category: "shelf", price: 8100, image: shelf11, rating: 4.2 },
  { id: 60, name: "Corner Shoe Rack Shelf", category: "shelf", price: 4300, image: shelf12, rating: 4.0 },
  { id: 61, name: "Minimalist Narrow Shelf", category: "shelf", price: 3500, image: shelf13, rating: 3.9 },
  { id: 62, name: "Kids Wall Toy Shelf", category: "shelf", price: 2700, image: shelf14, rating: 5.0 },
  { id: 63, name: "Bathroom Storage Shelf", category: "shelf", price: 3900, image: shelf15, rating: 5.0 },
  // { id: 64, name: "Open Back Wall Shelf", category: "shelf", price: 6100, image: shelf16, rating: 4.1 },
  /* -------- OTTOMAN (65-80) -------- */
  { id: 65, name: "Tufted Velvet Ottoman", category: "ottoman", price: 4200, image: otto1, rating: 4.1 },
  { id: 66, name: "Leather Storage Ottoman", category: "ottoman", price: 6800, image: otto2, rating: 4.5 },
  { id: 67, name: "Round Pouf Ottoman", category: "ottoman", price: 2100, image: otto3, rating: 3.8 },
  { id: 68, name: "Wooden Base Ottoman", category: "ottoman", price: 3500, image: otto4, rating: 4.0 },
  { id: 69, name: "Fabric Cube Ottoman", category: "ottoman", price: 2400, image: otto5, rating: 5.0 },
  { id: 70, name: "Storage Bench Ottoman", category: "ottoman", price: 7700, image: otto6, rating: 4.4 },
  { id: 71, name: "Ottoman with Tray Top", category: "ottoman", price: 5200, image: otto7, rating: 4.2 },
  { id: 72, name: "Outdoor Weatherproof Ottoman", category: "ottoman", price: 3600, image: otto8, rating: 3.9 },
  { id: 73, name: "Embroidered Ottoman", category: "ottoman", price: 2900, image: otto9, rating: 5.0 },
  { id: 74, name: "Ottoman with Wheels", category: "ottoman", price: 4300, image: otto10, rating: 4.0 },
  { id: 75, name: "Low Profile Ottoman", category: "ottoman", price: 2000, image: otto11, rating: 3.7 },
  { id: 76, name: "Patterned Ottoman", category: "ottoman", price: 3300, image: otto12, rating: 5.0 },
  { id: 77, name: "Boho Tassel Ottoman", category: "ottoman", price: 2700, image: otto13, rating: 5.0 },
  { id: 78, name: "Square Leather Ottoman", category: "ottoman", price: 6100, image: otto14, rating: 5.0 },
  { id: 79, name: "Velvet Round Ottoman", category: "ottoman", price: 3800, image: otto15, rating: 4.0 },
  { id: 80, name: "Tufted Storage Ottoman", category: "ottoman", price: 5400, image: otto16, rating: 4.2 },

  /* -------- PLANTS (81-96) -------- */
  { id: 81, name: "Fiddle Leaf Fig Plant (Large)", category: "plants", price: 2800, image: plant1, rating: 4.1 },
  { id: 82, name: "Monstera Deliciosa (Potted)", category: "plants", price: 2200, image: plant2, rating: 4.0 },
  { id: 83, name: "Snake Plant (Sansevieria)", category: "plants", price: 900, image: plant3, rating: 3.9 },
  { id: 84, name: "BBonsai Decorative Plant", category: "plants", price: 3200, image: plant4, rating: 4.3 },
  { id: 85, name: "Areca Palm Indoor Plant", category: "plants", price: 1800, image: plant5, rating: 3.8 },
  { id: 86, name: "ZZ Plant (Zamioculcas)", category: "plants", price: 1500, image: plant6, rating: 5.0 },
  { id: 87, name: "Pothos Hanging Plant", category: "plants", price: 700, image: plant7, rating: 3.9 },
  { id: 88, name: "Rubber Plant (Ficus)", category: "plants", price: 2000, image: plant8, rating: 4.0 },
  { id: 89, name: "Succulent Assortment (Set)", category: "plants", price: 600, image: plant9, rating: 5.0 },
  { id: 90, name: "Peace Lily (Potted)", category: "plants", price: 1200, image: plant10, rating: 4.1 },
  { id: 91, name: "Bird of Paradise Plant", category: "plants", price: 4100, image: plant11, rating: 4.2 },
  { id: 92, name: "Hanging Macramé Planter + Plant", category: "plants", price: 1400, image: plant12, rating: 3.8 },
  { id: 93, name: "Cactus Collection (3 pcs)", category: "plants", price: 900, image: plant13, rating: 3.9 },
  { id: 94, name: "Herb Garden Kit (Indoor)", category: "plants", price: 1700, image: plant14, rating: 4.0 },
  { id: 95, name: "Bonsai Starter Kit", category: "plants", price: 2600, image: plant15, rating: 5.0 },
  { id: 96, name: "Terrarium Glass Kit", category: "plants", price: 2100, image: plant16, rating: 4.0 },

  /* -------- LAMP (97-112) -------- */
  { id: 97, name: "Brass Floor Lamp", category: "lamp", price: 5400, image: lamp1, rating: 4.2 },
  { id: 98, name: "Industrial Table Lamp", category: "lamp", price: 2300, image: lamp2, rating: 3.9 },
  { id: 99, name: "Minimal LED Desk Lamp", category: "lamp", price: 1500, image: lamp3, rating: 5.0 },
  { id: 100, name: "Crystal Chandelier Mini", category: "lamp", price: 14200, image: lamp4, rating: 4.6 },
  { id: 101, name: "Hanging Pendant Lamp", category: "lamp", price: 4200, image: lamp5, rating: 4.1 },
  { id: 102, name: "Rattan Table Lamp", category: "lamp", price: 2900, image: lamp6, rating: 3.9 },
  { id: 103, name: "Smart Touch Bedside Lamp", category: "lamp", price: 3400, image: lamp7, rating: 4.0 },
  { id: 104, name: "Adjustable Architect Lamp", category: "lamp", price: 3100, image: lamp8, rating: 5.0 },
  { id: 105, name: "Vintage Edison Bulb Lamp", category: "lamp", price: 2600, image: lamp9, rating: 3.8 },
  { id: 106, name: "Minimal Wall Sconce Lamp", category: "lamp", price: 2000, image: lamp25, rating: 3.9 },
  { id: 107, name: "Tripod Floor Lamp", category: "lamp", price: 4700, image: lamp30, rating: 4.1 },
  { id: 108, name: "Glass Globe Table Lamp", category: "lamp", price: 3800, image: lamp12, rating: 4.0 },
  { id: 109, name: "Lantern Style Lamp", category: "lamp", price: 2400, image: lamp13, rating: 5.0 },
  { id: 110, name: "Arc Floor Lamp", category: "lamp", price: 6500, image: lamp14, rating: 4.3 },
  { id: 111, name: "Ceramic Base Lamp", category: "lamp", price: 2700, image: lamp15, rating: 5.0 },
  { id: 112, name: "Paper Shade Pendant Lamp", category: "lamp", price: 2200, image: lamp16, rating: 3.9 },

  /* -------- MIRROR (113-128) -------- */
  // { id: 113, name: "Ornate Gold Wall Mirror", category: "mirror", price: 7200, image: mirror1, rating: 4.3 },
  { id: 114, name: "Full-Length Leaner Mirror", category: "mirror", price: 9400, image: mirror2, rating: 4.5 },
  { id: 115, name: "Round Beveled Mirror", category: "mirror", price: 3800, image: mirror3, rating: 4.0 },
  { id: 116, name: "Sunburst Decorative Mirror", category: "mirror", price: 8200, image: mirror4, rating: 4.2 },
  { id: 117, name: "Antique Silver Mirror", category: "mirror", price: 7600, image: mirror5, rating: 4.1 },
  { id: 118, name: "Frameless Wall Mirror", category: "mirror", price: 2900, image: mirror6, rating: 3.9 },
  { id: 119, name: "Arched Top Mirror", category: "mirror", price: 5100, image: mirror7, rating: 4.0 },
  { id: 120, name: "Mirrored Panel Set", category: "mirror", price: 11200, image: mirror8, rating: 4.4 },
  { id: 121, name: "Beaded Frame Mirror", category: "mirror", price: 4300, image: mirror9, rating: 5.0 },
  { id: 122, name: "Oval Decorative Mirror", category: "mirror", price: 3900, image: mirror10, rating: 3.9 },
  { id: 123, name: "Leather Strap Hanging Mirror", category: "mirror", price: 4700, image: mirror11, rating: 4.0 },
  { id: 124, name: "Rustic Frame Mirror", category: "mirror", price: 3500, image: mirror12, rating: 3.9 },
  { id: 125, name: "Modern Slim Mirror", category: "mirror", price: 3200, image: mirror13, rating: 5.0},
  { id: 126, name: "Gallery Wall Mirror Cluster", category: "mirror", price: 8600, image: mirror14, rating: 4.2 },
  { id: 127, name: "Double Frame Mirror", category: "mirror", price: 5900, image: mirror15, rating: 5.0 },
  { id: 128, name: "Embossed Metal Mirror", category: "mirror", price: 6500, image: mirror16, rating: 4.1 },

  /* -------- SWING (129-144) -------- */
  { id: 129, name: "Hanging Macramé Swing", category: "swing", price: 5200, image: swing1, rating: 4.1 },
  { id: 130, name: "Rattan Egg Swing Chair", category: "swing", price: 8800, image: swing2, rating: 4.4 },
  { id: 131, name: "Outdoor Hammock Swing", category: "swing", price: 4300, image: swing3, rating: 4.0 },
  { id: 132, name: "Padded Porch Swing", category: "swing", price: 7200, image: swing4, rating: 4.2 },
  { id: 133, name: "Kids Indoor Swing Seat", category: "swing", price: 2600, image: swing5, rating: 5.0 },
  { id: 134, name: "Rope Swing with Cushion", category: "swing", price: 3100, image: swing6, rating: 5.0 },
  { id: 135, name: "Boho Woven Swing", category: "swing", price: 4700, image: swing7, rating: 4.0 },
  { id: 136, name: "Canopy Swing Bed", category: "swing", price: 15600, image: swing8, rating: 4.6 },
  { id: 137, name: "Metal Frame Garden Swing", category: "swing", price: 9400, image: swing9, rating: 4.2 },
  { id: 138, name: "Single Rope Hanging Swing", category: "swing", price: 2100, image: swing10, rating: 3.7 },
  { id: 139, name: "Indoor Pod Swing", category: "swing", price: 6700, image: swing11, rating: 4.1 },
  { id: 140, name: "Hanging Chair with Stand", category: "swing", price: 9800, image: swing12, rating: 4.3 },
  { id: 141, name: "Cushioned Balcony Swing", category: "swing", price: 5400, image: swing13, rating: 4.0 },
  { id: 142, name: "Handmade Jute Swing", category: "swing", price: 3000, image: swing14, rating: 5.0 },
  { id: 143, name: "Two-Seater Patio Swing", category: "swing", price: 11200, image: swing15, rating: 4.4 },
  { id: 144, name: "Foldable Travel Swing", category: "swing", price: 1950, image: swing16, rating: 5.0 },

  /* -------- TABLE (145-160) -------- */
  { id: 145, name: "Solid Wood Coffee Table", category: "wood", price: 8200, image: wood1, rating: 4.2 },
  { id: 146, name: "Extendable Dining Table", category: "wood", price: 21200, image: wood2, rating: 4.5 },
  { id: 147, name: "Nesting Side Tables (Set)", category: "wood", price: 5400, image: wood3, rating: 4.0 },
  { id: 148, name: "Marble Top Console Table", category: "wood", price: 15600, image: wood4, rating: 4.4 },
  { id: 149, name: "Industrial Work Desk", category: "wood", price: 9200, image: wood5, rating: 4.1 },
  { id: 150, name: "Round Pedestal Dining Table", category: "wood", price: 13200, image: wood6, rating: 4.3 },
  { id: 151, name: "Accent Side Table", category: "wood", price: 2800, image: wood7, rating: 3.9 },
  { id: 152, name: "Foldable Study Table", category: "wood", price: 3600, image: wood8, rating: 4.0 },
  { id: 153, name: "Outdoor Picnic Table", category: "wood", price: 4900, image: wood9, rating: 3.8 },
  { id: 154, name: "Glass Top Coffee Table", category: "wood", price: 7600, image: wood10, rating: 5.0 },
  { id: 155, name: "Bedside Nightstand Table", category: "wood", price: 3300, image: wood11, rating: 3.9 },
  { id: 156, name: "Handcrafted Carved Table", category: "wood", price: 11800, image: wood12, rating: 4.4 },
  { id: 157, name: "Console Entryway Table", category: "wood", price: 6800, image: wood13, rating: 4.0 },
  { id: 158, name: "Trestle Dining Table", category: "wood", price: 14200, image: wood14, rating: 4.3 },
  { id: 159, name: "Accent Folding Table", category: "wood", price: 2500, image: wood15, rating: 5.0 },
  // { id: 160, name: "Mid-Century Coffee Table", category: "wood", price: 5300, image: wood16, rating: 4.0 },
  ];


// const Shop = () => {
//   const { addToCart } = useContext(CartContext);
//   const { wishlist, toggleWishlist } = useContext(WishlistContext);

//   const [category, setCategory] = useState("All");
//   const [rating, setRating] = useState(0);
//   const [maxPrice, setMaxPrice] = useState(40000);
//   const [isOpen, setIsOpen] = useState(false);

//   const filteredProducts = useMemo(() => {
//     return products.filter((p) => {
//       const matchCategory =
//         category === "All" || p.category.toLowerCase() === category.toLowerCase();
//       const matchRating = p.rating >= rating;
//       const matchPrice = p.price <= maxPrice;
//       return matchCategory && matchRating && matchPrice;
//     });
//   }, [category, rating, maxPrice]);

//   const isInWishlist = (id) => wishlist.some((item) => item.id === id);

//   return (
//     <div className="shop-page">
//       <button className="filter-toggle" onClick={() => setIsOpen(!isOpen)}>
//         <FaFilter /> {isOpen ? "Close Filters" : "Open Filters"}
//       </button>

//       {/* Sidebar */}
//       <aside className={`shop-sidebar ${isOpen ? "open" : ""}`}>
//         <h2 className="sidebar-title">Filters</h2>

//         <div className="filter-section">
//           <h3>Category</h3>
//           <select value={category} onChange={(e) => setCategory(e.target.value)}>
//             {[
//               "All",
//               "sofa",
//               "chair",
//               "lamp",
//               "wall-decor",
//               "shelf",
//               "ottoman",
//               "swing",
//               "mirror",
//               "plants",
//               "wood",
//             ].map((c) => (
//               <option key={c} value={c}>
//                 {c.charAt(0).toUpperCase() + c.slice(1)}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="filter-section">
//           <h3>Rating</h3>
//           <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
//             {[0, 3, 4, 5].map((r) => (
//               <option key={r} value={r}>
//                 {r === 0 ? "All Ratings" : `${r} Stars & Up`}
//               </option>
//             ))}
//           </select>
//         </div>

//         <div className="filter-section">
//           <h3>Max Price: ₹{maxPrice}</h3>
//           <input
//             type="range"
//             min="0"
//             max="40000"
//             step="500"
//             value={maxPrice}
//             onChange={(e) => setMaxPrice(Number(e.target.value))}
//           />
//         </div>
//       </aside>

//       {/* Products Grid */}
//       <div className="shop-content">
//         <div className="shop-products">
//           {filteredProducts.length === 0 && <p>No products found!</p>}

//           {filteredProducts.map((product) => (
//             <div key={product.id} className="product-card">
//               <div className="product-img">
//                 <img src={product.image} alt={product.name} />
//               </div>

//               <div className="product-info">
//                 <h4>{product.name}</h4>
//                 <p className="price">₹{product.price}</p>
//                 <p className="rating">{"⭐".repeat(Math.floor(product.rating))}</p>

//                 <div className="product-actions">
//                   <button onClick={() => addToCart(product)} className="cart-btn">
//                     <FaShoppingCart />
//                   </button>
//                   <button onClick={() => toggleWishlist(product)} className="wishlist-btn">
//                     {isInWishlist(product.id) ? <FaHeart color="red" /> : <FaRegHeart />}
//                   </button>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Shop;

const Shop = () => {
  const { addToCart } = useContext(CartContext);
  const { wishlist, toggleWishlist } = useContext(WishlistContext);

  const [category, setCategory] = useState("All");
  const [rating, setRating] = useState(0);
  const [maxPrice, setMaxPrice] = useState(40000);
  const [isOpen, setIsOpen] = useState(false);

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCategory =
        category === "All" || p.category.toLowerCase() === category.toLowerCase();
      const matchRating = p.rating >= rating;
      const matchPrice = p.price <= maxPrice;
      return matchCategory && matchRating && matchPrice;
    });
  }, [category, rating, maxPrice]);

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  return (
    <div className="shop-page">
      {/* Filter Button */}
      <button className="filter-toggle" onClick={() => setIsOpen(!isOpen)}>
        <FaFilter /> {isOpen ? "Close Filters" : "Open Filters"}
      </button>

      {/* Sidebar */}
      <aside className={`shop-sidebar ${isOpen ? "open" : ""}`}>
        <h2 className="sidebar-title">Filters</h2>

        <div className="filter-section">
          <h3>Category</h3>
          <select value={category} onChange={(e) => setCategory(e.target.value)}>
            {[
              "All",
              "sofa",
              "chair",
              "lamp",
              "wall-decor",
              "shelf",
              "ottoman",
              "swing",
              "mirror",
              "plants",
              "wood",
            ].map((c) => (
              <option key={c} value={c}>
                {c.charAt(0).toUpperCase() + c.slice(1)}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-section">
          <h3>Rating</h3>
          <select value={rating} onChange={(e) => setRating(Number(e.target.value))}>
            {[0, 3, 4, 5].map((r) => (
              <option key={r} value={r}>
                {r === 0 ? "All Ratings" : `${r} Stars & Up`}
              </option>
            ))}
          </select>
        </div>

        <div className="filter-section">
          <h3>Max Price: ₹{maxPrice}</h3>
          <input
            type="range"
            min="0"
            max="40000"
            step="500"
            value={maxPrice}
            onChange={(e) => setMaxPrice(Number(e.target.value))}
          />
        </div>
      </aside>

      {/* Product Grid */}
      <div className="shop-content">
        <div className="shop-products">
          {filteredProducts.length === 0 && <p>No products found!</p>}

          {filteredProducts.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-img">
                <img src={product.image} alt={product.name} />
              </div>

              <div className="product-info">
                <h4 className="product-name">{product.name}</h4>
                <div className="price-rating">
                  <p className="price">₹{product.price}</p>
                  <p className="rating">
                    {Array.from({ length: Math.floor(product.rating) }).map((_, i) => (
                      <FaStar key={i} />
                    ))}
                  </p>
                </div>

                <div className="product-actions">
                  <button onClick={() => addToCart(product)} className="cart-btn">
                    <FaShoppingCart />
                  </button>
                  <button onClick={() => toggleWishlist(product)} className="wishlist-btn">
                    {isInWishlist(product.id) ? <FaHeart color="red" /> : <FaRegHeart />}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Shop;