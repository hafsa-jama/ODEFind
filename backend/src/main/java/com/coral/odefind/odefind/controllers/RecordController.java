package com.coral.odefind.odefind.controllers;

import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;

@RestController
public class RecordController {
    
    @GetMapping("/")
    // test method to show Controller 
    //is working - remove when adding Controller functionality
    public String test() {  
        return "Hello World";
    }

}
