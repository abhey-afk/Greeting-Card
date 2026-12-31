import { defineConfig } from '@playwright/test';
export default defineConfig({
 testDir:'./tests', timeout:45000, fullyParallel:true, workers:3,
 use:{baseURL:'http://127.0.0.1:4173',headless:true,channel:'chrome',screenshot:'only-on-failure'},
 webServer:{command:'npm run preview -- --port 4173',url:'http://127.0.0.1:4173',reuseExistingServer:true},
 reporter:[['list'],['html',{open:'never'}]]
});
