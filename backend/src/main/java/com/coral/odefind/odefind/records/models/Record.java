package com.coral.odefind.odefind.records.models;

import jakarta.persistence.Id;
import jakarta.persistence.Entity;


@Entity
public class Record {
    @Id
    private Integer id;

    private String category;
    private Double xCoord;
    private Double yCoord;

    public Record() {

    }

    public Record(Integer id,String category,Double xCoord,Double yCoord) {
        this.id = id;
        this.category = category;
        this.xCoord = xCoord;
        this.yCoord = yCoord;

    }

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getCategory() {
        return category;
    }

    public void setCategory(String category) {
        this.category = category;
    }

    public Double getXCoord() {
        return xCoord;
    }

    public void setXCoord(Double xCoord) {
        this.xCoord = xCoord;
    }

    public Double getYCoord() {
        return yCoord;
    }

    public void setYCoord(Double yCoord) {
        this.yCoord = yCoord;
    }

}
