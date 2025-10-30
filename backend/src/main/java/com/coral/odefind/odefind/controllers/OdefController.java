package com.coral.odefind.odefind.controllers;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
public class OdefController {
    
    @GetMapping("/")
    public String test() {  // test method to show Controller is working - remove when adding Controller functionality
        return "Hello World";
    }

}
