import React, { useState } from "react";
import axios from "axios";
import "../../styles/ticketForm.css";

const Input = ({ label, name, type = "text", required, value, onChange }) => (
  <div className="form-group">
    <label>
      {label} {required && <span className="required">*</span>}
    </label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      required={required}
    />
  </div>
);

const Select = ({ label, name, options, required, value, onChange }) => (
  <div className="form-group">
    <label>
      {label} {required && <span className="required">*</span>}
    </label>
    <select
      name={name}
      value={value}
      onChange={onChange}
      required={required}
    >
      <option value="">Select {label}</option>
      {options.map((op, i) => (
        <option key={i} value={op}>
          {op}
        </option>
      ))}
    </select>
  </div>
);

const Section = ({ title, children }) => (
  <div className="section">
    <h3>{title}</h3>
    <div className="section-grid">{children}</div>
  </div>
);

/* ---------------- Form ---------------- */

const TicketForm = () => {
  const [form, setForm] = useState({
    callReceiveDate: "",
    dueDate: "",
    statusOfCall: "",
    callType: "",
    customerName: "",
    projectName: "",
    projectType: "",
    customerCallNumber: "",
    customerSPOC: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    siteType: "",
    userName: "",
    userContactNumber: "",
    userMailId: "",
    assetType: "",
    assetSerialNumber: "",
    solutionId: "",
    issueReported: "",
  });

  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://127.0.0.1:5000/api/tickets/create", form);
      alert("Ticket Created Successfully");
    } catch (err) {
      alert("Error creating ticket: " + err.message);
      console.log(err);
    }
  };

  return (
    <div className="ticket-wrapper">
      <h2>Ticket Creation Form</h2>

      <form onSubmit={handleSubmit}>
        <Section title="Ticket Information">
          <Input label="Call Receive Date" name="callReceiveDate" type="date" required value={form.callReceiveDate} onChange={handleChange} />
          <Select label="Call Type" name="callType" options={["Installation", "Repair"]} required value={form.callType} onChange={handleChange} />
          <Input label="Due Date" name="dueDate" type="date" required value={form.dueDate} onChange={handleChange} />
        </Section>

        <Section title="Customer / Project Details">
          <Input label="Customer Name" name="customerName" required value={form.customerName} onChange={handleChange} />
          <Select label="Project Name" name="projectName" options={["Project A", "Project B"]} required value={form.projectName} onChange={handleChange} />
          <Select label="Project Type" name="projectType" options={["Type 1", "Type 2"]} value={form.projectType} onChange={handleChange} />
          <Input label="Customer Call Number" name="customerCallNumber" value={form.customerCallNumber} onChange={handleChange} />
          <Select label="Customer SPOC" name="customerSPOC" options={["SPOC 1", "SPOC 2"]} value={form.customerSPOC} onChange={handleChange} />
        </Section>

        <Section title="Address Details">
          <Input label="Address" name="address" required value={form.address} onChange={handleChange} />
          <Input label="City" name="city" required value={form.city} onChange={handleChange} />
          <Input label="State" name="state" required value={form.state} onChange={handleChange} />
          <Input label="Pincode" name="pincode" required value={form.pincode} onChange={handleChange} />
          <Select label="Site Type" name="siteType" options={["Onsite", "Remote"]} value={form.siteType} onChange={handleChange} />
        </Section>

        <Section title="User Details">
          <Input label="User Name" name="userName" required value={form.userName} onChange={handleChange} />
          <Input label="User Contact Number" name="userContactNumber" value={form.userContactNumber} onChange={handleChange} />
          <Input label="User Mail ID" name="userMailId" value={form.userMailId} onChange={handleChange} />
        </Section>

        <Section title="Asset Details">
          <Select label="Asset Type" name="assetType" options={["Laptop", "Printer", "Router"]} required value={form.assetType} onChange={handleChange} />
          <Input label="Asset Serial Number" name="assetSerialNumber" value={form.assetSerialNumber} onChange={handleChange} />
          <Input label="Solution ID" name="solutionId" value={form.solutionId} onChange={handleChange} />
        </Section>

        <Section title="Issue Details">
          <Input label="Issue Reported" name="issueReported" required value={form.issueReported} onChange={handleChange} />
          <Select label="Status Of Call" name="statusOfCall" options={["Open", "In Progress", "Closed"]} required value={form.statusOfCall} onChange={handleChange} />
        </Section>

        <button className="submit-btn" type="submit">
          Submit Ticket
        </button>
      </form>
    </div>
  );
};

export default TicketForm;

