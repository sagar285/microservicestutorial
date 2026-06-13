const express = require('express');
const { createProxyMiddleware } = require('http-proxy-middleware');
const router = express.Router();
const { AUTH_SERVICE_URL, PRODUCT_SERVICE_URL } = require('../config/services.config');
const authMiddleware = require('../middleware/auth.middleware');

router.use("/auth", createProxyMiddleware({ target: AUTH_SERVICE_URL, changeOrigin: true, pathRewrite: { 
    '^/': '/api/auth/',
 } }))

 router.use("/products",authMiddleware,createProxyMiddleware({
    target: PRODUCT_SERVICE_URL,
    changeOrigin: true,
    pathRewrite: {
        '^/': '/api/product/',
    }
 }))


 router.use("/chat",createProxyMiddleware({
    target:'http://localhost:5003',
    ws:true,
    changeOrigin:true,
 }))
 

 router.use(
   '/users',
   authMiddleware,
   createProxyMiddleware({
     target: 'http://localhost:5004',
     changeOrigin: true,
     pathRewrite: {
       '^/': '/api/users/',
     },
   })
 );

module.exports = router;