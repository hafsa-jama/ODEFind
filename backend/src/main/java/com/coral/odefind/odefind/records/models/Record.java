package com.coral.odefind.odefind.records.models;

import jakarta.persistence.Id;

import jakarta.persistence.Entity;
import jakarta.persistence.Table;

@Entity
@Table(name = "schools")
public class Record {
    @Id
    private String id;
    private String province;
    private String authName;
    private String name;
    private String address;
    private String locality;
    private Boolean french;
    private int iscedMin;
    private int iscedMax;
    private Double xCoord;
    private Double yCoord;

    public Record() {
        
    }

    public Record(String id, String province, String authName, 
                        String name, String address, String locality,
                        Boolean french, int iscedMin, int iscedMax,
                        Double xCoord, Double yCoord) {
        this.id = id;
        this.province = province;
        this.authName = authName;
        this.name = name;
        this.address = address;
        this.locality = locality;
        this.french = french;
        this.iscedMin = iscedMin;
        this.iscedMax = iscedMax;
        this.xCoord = xCoord;
        this.yCoord = yCoord;

    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getProvince() {
        return province;
    }

    public void setProvince(String province) {
        this.province = province;
    }

    public String getAuthName() {
        return authName;
    }

    public void setAuthName(String authName) {
        this.authName = authName;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getAddress() {
        return address;
    }

    public void setAddress(String address) {
        this.address = address;
    }

    public String getLocality() {
        return locality;
    }

    public void setLocality(String locality) {
        this.locality = locality;
    }

    public int getIscedMin() {
        return this.iscedMin;
    }

    public void setIscedMin(int iscedMin) {
        this.iscedMin = iscedMin;
    }

    public int getIscedMax() {
        return this.iscedMax;
    }

    public void setIscedMax(int iscedMax) {
        this.iscedMax = iscedMax;
    }

    public Boolean getFrench() { 
        return french;
    }

    public void setFrench(Boolean french) {
        this.french = french;
    }

    // format for getters needs to be getxCoord, getyCoord for consistent mapping results
    // the second letter after the get is forced to lower case so if we use getXCoord
    // it will send xcoord to the front end
    public Double getxCoord() {
        return xCoord;
    }

    public void setxCoord(Double xCoord) {
        this.xCoord = xCoord;
    }

    public Double getyCoord() {
        return yCoord;
    }

    public void setyCoord(Double yCoord) {
        this.yCoord = yCoord;
    }

}
