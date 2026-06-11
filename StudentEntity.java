package com.sample.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;
//import lombok.AllArgsConstructor;
//import lombok.Data;
//import lombok.NoArgsConstructor;

@Entity
//@AllArgsConstructor
//@NoArgsConstructor
//@Data
@Table(name="STUDENTS")
public class StudentEntity {
	
	@Id
	@Column(name="SID")
	private int id;
	
	@Column(name="SNAME")
	private String name;
	
	@Column(name="MARK")
	private int mark;
	
	@Column(name="ADDRESS")
	private String address;
	
	@Column(name="AGE")
	private int age;

	public StudentEntity() {
		
		
	}
	public StudentEntity(int id, String name, int mark, String address, int age) {
		
		this.id = id;
		this.name = name;
		this.mark = mark;
		this.address = address;
		this.age = age;
	}

	public int getId() {
		return id;
	}

	public void setId(int id) {
		this.id = id;
	}

	public String getName() {
		return name;
	}

	public void setName(String name) {
		this.name = name;
	}

	public int getMark() {
		return mark;
	}

	public void setMark(int mark) {
		this.mark = mark;
	}

	public String getAddress() {
		return address;
	}

	public void setAddress(String address) {
		this.address = address;
	}

	public int getAge() {
		return age;
	}

	public void setAge(int age) {
		this.age = age;
	}
//	public String getStudentName() {
//		// TODO Auto-generated method stub
//		return null;
//	}
//	public int getStudentAge() {
//		// TODO Auto-generated method stub
//		return 0;
//	}
//	public int getStudentMarks() {
//		// TODO Auto-generated method stub
//		return 0;
//	}
//	public void setStudentName(String studentname) {
//		// TODO Auto-generated method stub
//		
//	}
//	public void setStudentAge(int studentAge) {
//		// TODO Auto-generated method stub
//		
//	}
//	public void setStudentMarks(int studentMarks) {
//		// TODO Auto-generated method stub
//		
//	}
//	public int getStudentId() {
//		// TODO Auto-generated method stub
//		return 0;
//	}
//	public void setStudentId(int studentId) {
//		// TODO Auto-generated method stub
//		
//	}
//	public String getStudentAddress() {
//		// TODO Auto-generated method stub
//		return null;
//	}
//	public void setStudentAddress(String studentAddress) {
//		// TODO Auto-generated method stub
//		
//	}

	
}
