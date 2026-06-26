package com.weather.weatherapp.api;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class Weather {
    @RequestMapping (value="/hello")
    public String hello(){
        return "Hello,it's my first spring Boot Application project";

    }
}
