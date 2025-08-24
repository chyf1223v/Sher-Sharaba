import React, { useState } from "react";
import { FaUser, FaEnvelope, FaPhone, FaIdCard, FaGlobe, FaMapMarkerAlt, FaMoneyBillWave, FaTools, FaUsers, FaChevronDown, FaChevronUp } from "react-icons/fa";
import { FiSend } from "react-icons/fi";
import axios from "axios"

const MemberRs = () =>  {
  const [formData, setFormData] = useState({
    name: "",
    contactPerson: "",
    email: "",
    phone: "",
    website: "",
    location: "",
    financePartner: false,
    resourcePartner: false,
    teamPartner: false,
    otherPartner: false,
    otherPartnerDetails: "",
    partnerRole: "",
    
    // Finance Partner specific
    contributionAmount: "",
    paymentMode: "",
    fundingConditions: "",
    totalDonationAmount: "",
    donationFrequency: "",
    
    // Resource Partner specific
    resourceType: [],
    resourceAvailability: "",
    resourceQuantity: "",
    resourceDescription: "",
    
    // Team Partner specific
    servicesProvided: [],
    collaborationMode: "",
    serviceDuration: "",
    workHours: "",
    workTiming: "",
    
    experience: "",
    reason: "",
    additionalComments: "",
    agreement: false,
    infoAccurate: false
  });

  const [activeKey, setActiveKey] = useState(null);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === "financePartner" && checked) {
      setActiveKey("finance");
    } else if (name === "resourcePartner" && checked) {
      setActiveKey("resource");
    } else if (name === "teamPartner" && checked) {
      setActiveKey("team");
    } else if (name === "otherPartner" && checked) {
      setActiveKey("other");
    }
    
    if (type === "checkbox" && name.startsWith("resourceType_")) {
      const resourceType = name.replace("resourceType_", "");
      let updatedTypes = [...formData.resourceType];
      if (checked) {
        updatedTypes.push(resourceType);
      } else {
        updatedTypes = updatedTypes.filter(type => type !== resourceType);
      }
      setFormData({
        ...formData,
        resourceType: updatedTypes
      });
      return;
    }
    
    if (type === "checkbox" && name.startsWith("servicesProvided_")) {
      const service = name.replace("servicesProvided_", "");
      let updatedServices = [...formData.servicesProvided];
      if (checked) {
        updatedServices.push(service);
      } else {
        updatedServices = updatedServices.filter(s => s !== service);
      }
      setFormData({
        ...formData,
        servicesProvided: updatedServices
      });
      return;
    }
    
    setFormData({
      ...formData,
      [name]: type === "checkbox" ? checked : value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      console.log("Submitting form data:", formData);
      const { data } = await axios.post("http://localhost:3000/api/Partners", formData);
      console.log("Response:", data);
      setSubmitted(true);
      alert("Partnership request submitted successfully!");
    } catch (error) {
      console.error("Error submitting form:", error);
      alert("Submission failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const toggleAccordion = (key) => {
    setActiveKey(activeKey === key ? null : key);
  };

  if (submitted) {
    return (
      <div className="container mx-auto mt-12 px-4">
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <div className="bg-green-100 border border-green-400 text-green-700 px-6 py-4 rounded-lg shadow-lg text-center">
              <h4 className="text-xl font-bold mb-3">Thank You!</h4>
              <p className="mb-4">Your partnership registration has been submitted successfully.</p>
              <button
                className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded border border-green-600 hover:border-green-700 transition duration-200"
                onClick={() => setSubmitted(false)}
              >
                Register Another Partner
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto my-12 px-4">
      <div className="flex justify-center">
        <div className="w-full max-w-4xl">
          <div className="bg-white shadow-2xl border-0 rounded-lg overflow-hidden">
            <div className="bg-blue-600 text-white py-4 text-center">
              <h2 className="text-2xl font-bold">Partnership Registration</h2>
            </div>
            <div className="p-6">
              <div onSubmit={handleSubmit}>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaUser className="inline mr-2" />Full Name / Organization Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaUser className="inline mr-2" />Contact Person Name (if organization)
                  </label>
                  <input
                    type="text"
                    name="contactPerson"
                    value={formData.contactPerson}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaEnvelope className="inline mr-2" />Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaPhone className="inline mr-2" />Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaGlobe className="inline mr-2" />Website / Social Media
                  </label>
                  <input
                    type="text"
                    name="website"
                    value={formData.website}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaMapMarkerAlt className="inline mr-2" />Location / Address
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    required
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <FaIdCard className="inline mr-2" />Partnership Category (Select One or More)
                  </label>
                  <div className="space-y-2">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="financePartner"
                        checked={formData.financePartner}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                      />
                      <span className="text-sm">Finance Partner (Donating funds to support the platform)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="resourcePartner"
                        checked={formData.resourcePartner}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                      />
                      <span className="text-sm">Resource Partner (Providing volunteers, infrastructure, venue, or other resources)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="teamPartner"
                        checked={formData.teamPartner}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                      />
                      <span className="text-sm">Team Partner (Offering services such as content writing, editing, event management, marketing, etc.)</span>
                    </label>
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        name="otherPartner"
                        checked={formData.otherPartner}
                        onChange={handleChange}
                        className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                      />
                      <span className="text-sm">Others (please specify)</span>
                    </label>
                    {formData.otherPartner && (
                      <input
                        type="text"
                        name="otherPartnerDetails"
                        value={formData.otherPartnerDetails}
                        onChange={handleChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mt-2"
                        placeholder="Please specify other partnership type"
                      />
                    )}
                  </div>
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Partner Role Description
                  </label>
                  <textarea
                    rows={3}
                    name="partnerRole"
                    value={formData.partnerRole}
                    onChange={handleChange}
                    placeholder="Describe your intended role and how you plan to contribute to the platform"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>

                {/* Finance Partner Accordion */}
                <div className="mb-6 border border-gray-200 rounded-lg">
                  <button
                    type="button"
                    className="w-full px-4 py-3 text-left bg-gray-50 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-t-lg border-b border-gray-200"
                    onClick={() => toggleAccordion("finance")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <FaMoneyBillWave className="mr-2" />
                        <span className="font-medium">Finance Partner Details</span>
                      </div>
                      {activeKey === "finance" ? <FaChevronUp /> : <FaChevronDown />}
                    </div>
                  </button>
                  {activeKey === "finance" && (
                    <div className="p-4 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Contribution Amount for this time
                        </label>
                        <input
                          type="text"
                          name="contributionAmount"
                          value={formData.contributionAmount}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Payment Mode (Bank Transfer, UPI, etc.)
                        </label>
                        <input
                          type="text"
                          name="paymentMode"
                          value={formData.paymentMode}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Any Conditions or Expectations for Funding (if any)
                        </label>
                        <input
                          type="text"
                          name="fundingConditions"
                          value={formData.fundingConditions}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Total Amount You Plan to Donate/Support
                        </label>
                        <input
                          type="text"
                          name="totalDonationAmount"
                          value={formData.totalDonationAmount}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Frequency of Donation
                        </label>
                        <select
                          name="donationFrequency"
                          value={formData.donationFrequency}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select frequency</option>
                          <option value="One-time">One-time</option>
                          <option value="Monthly">Monthly</option>
                          <option value="Quarterly">Quarterly</option>
                          <option value="Annually">Annually</option>
                        </select>
                      </div>
                    </div>
                  )}
                </div>

                {/* Resource Partner Accordion */}
                <div className="mb-6 border border-gray-200 rounded-lg">
                  <button
                    type="button"
                    className="w-full px-4 py-3 text-left bg-gray-50 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-t-lg border-b border-gray-200"
                    onClick={() => toggleAccordion("resource")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <FaTools className="mr-2" />
                        <span className="font-medium">Resource Partner Details</span>
                      </div>
                      {activeKey === "resource" ? <FaChevronUp /> : <FaChevronDown />}
                    </div>
                  </button>
                  {activeKey === "resource" && (
                    <div className="p-4 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Type of Resource Provided
                        </label>
                        <div className="space-y-2">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="resourceType_volunteers"
                              checked={formData.resourceType.includes("volunteers")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Volunteers</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="resourceType_infrastructure"
                              checked={formData.resourceType.includes("infrastructure")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Infrastructure (Office space, computers, etc.)</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="resourceType_venue"
                              checked={formData.resourceType.includes("venue")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Venue for Events</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="resourceType_team"
                              checked={formData.resourceType.includes("team")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Team Members / Mentors</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="resourceType_other"
                              checked={formData.resourceType.includes("other")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Other (Please specify)</span>
                          </label>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Availability / Duration of Support
                        </label>
                        <input
                          type="text"
                          name="resourceAvailability"
                          value={formData.resourceAvailability}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Quantity of Resource
                        </label>
                        <input
                          type="text"
                          name="resourceQuantity"
                          value={formData.resourceQuantity}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Description of Resources
                        </label>
                        <textarea
                          rows={3}
                          name="resourceDescription"
                          value={formData.resourceDescription}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                        />
                      </div>
                    </div>
                  )}
                </div>

                {/* Team Partner Accordion */}
                <div className="mb-6 border border-gray-200 rounded-lg">
                  <button
                    type="button"
                    className="w-full px-4 py-3 text-left bg-gray-50 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 rounded-t-lg border-b border-gray-200"
                    onClick={() => toggleAccordion("team")}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <FaUsers className="mr-2" />
                        <span className="font-medium">Team Partner Details</span>
                      </div>
                      {activeKey === "team" ? <FaChevronUp /> : <FaChevronDown />}
                    </div>
                  </button>
                  {activeKey === "team" && (
                    <div className="p-4 space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Services You Can Provide
                        </label>
                        <div className="space-y-2">
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="servicesProvided_writing"
                              checked={formData.servicesProvided.includes("writing")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Writing / Editing</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="servicesProvided_marketing"
                              checked={formData.servicesProvided.includes("marketing")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Marketing & Promotions</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="servicesProvided_events"
                              checked={formData.servicesProvided.includes("events")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Event Management</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="servicesProvided_training"
                              checked={formData.servicesProvided.includes("training")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Training & Workshops</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="servicesProvided_technical"
                              checked={formData.servicesProvided.includes("technical")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Technical Support (Website, App, etc.)</span>
                          </label>
                          <label className="flex items-center">
                            <input
                              type="checkbox"
                              name="servicesProvided_other"
                              checked={formData.servicesProvided.includes("other")}
                              onChange={handleChange}
                              className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                            />
                            <span className="text-sm">Other (Please specify)</span>
                          </label>
                        </div>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Preferred Mode of Collaboration
                        </label>
                        <select
                          name="collaborationMode"
                          value={formData.collaborationMode}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        >
                          <option value="">Select mode</option>
                          <option value="Remote">Remote</option>
                          <option value="On-site">On-site</option>
                          <option value="Hybrid">Hybrid</option>
                        </select>
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Duration of Service (in months or years)
                        </label>
                        <input
                          type="text"
                          name="serviceDuration"
                          value={formData.serviceDuration}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Hours of work (no. of hours)
                        </label>
                        <input
                          type="text"
                          name="workHours"
                          value={formData.workHours}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Timing of work (e.g., 10am to 5pm)
                        </label>
                        <input
                          type="text"
                          name="workTiming"
                          value={formData.workTiming}
                          onChange={handleChange}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        />
                      </div>
                    </div>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Experience and Past Contributions
                  </label>
                  <textarea
                    rows={3}
                    name="experience"
                    value={formData.experience}
                    onChange={handleChange}
                    placeholder="Provide details of any similar past projects/partnerships"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Why Do You Want to Partner with Us?
                  </label>
                  <textarea
                    rows={3}
                    name="reason"
                    value={formData.reason}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="mb-6">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Any Additional Comments or Requirements
                  </label>
                  <textarea
                    rows={2}
                    name="additionalComments"
                    value={formData.additionalComments}
                    onChange={handleChange}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none"
                  />
                </div>

                <div className="mb-6 space-y-2">
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="agreement"
                      checked={formData.agreement}
                      onChange={handleChange}
                      required
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                    />
                    <span className="text-sm">I agree to the terms and conditions</span>
                  </label>
                  <label className="flex items-center">
                    <input
                      type="checkbox"
                      name="infoAccurate"
                      checked={formData.infoAccurate}
                      onChange={handleChange}
                      required
                      className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2 mr-2"
                    />
                    <span className="text-sm">I confirm that the provided information is accurate and true</span>
                  </label>
                </div>

                <div className="text-center mt-8">
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-bold py-3 px-8 rounded-md transition duration-200 flex items-center justify-center mx-auto text-lg"
                  >
                    <FiSend className="mr-2" />
                    {loading ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MemberRs;