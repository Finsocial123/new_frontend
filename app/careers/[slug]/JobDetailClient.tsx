"use client"

import type React from "react"
import { useRouter } from "next/navigation"
import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  ArrowLeft,
  Building2,
  Clock,
  MapPin,
  BriefcaseBusiness,
  CheckCircle2,
  X,
  Upload,
  User,
  Phone,
  FileText,
  ArrowRight,
  Mail,
  AlertCircle,
} from "lucide-react"
import { EnhancedButton } from "@/components/ui-button"
import { EnhancedInput } from "@/components/enhanced-input"
import { EnhancedTextarea } from "@/components/enhanced-textarea"
import { ConfettiButton } from "@/components/confetti-button"
import { Navbar } from "@/components/navbar"
import type { JobData } from "./types"
import emailjs from '@emailjs/browser';

export default function JobDetailClient({ 
  jobData, 
  slug 
}: { 
  jobData: JobData | null,
  slug: string
}) {
  const router = useRouter()

  // Application form state
  const [showApplicationForm, setShowApplicationForm] = useState(false)
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phoneNumber: "",
    coverLetter: "",
  })
  const [resumeFile, setResumeFile] = useState<File | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [errors, setErrors] = useState<{ [key: string]: string }>({})
  const [submitError, setSubmitError] = useState<string | null>(null)

  // Refs
  const fileInputRef = useRef<HTMLInputElement>(null)

  // Handle if job not found
  if (!jobData) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Navbar />
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Job Not Found</h1>
          <p className="text-muted-foreground mb-6">The job you're looking for doesn't exist or has been removed.</p>
          <div>
            <EnhancedButton onClick={() => router.push("/careers")}>Back to Careers</EnhancedButton>
          </div>
        </div>
      </div>
    )
  }

  const job = jobData;

  // Handle input changes
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [id]: value,
    }))

    // Clear error when user types
    if (errors[id]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[id]
        return newErrors
      })
    }
  }

  // Handle file upload
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const file = e.target.files[0]

      // Validate file type (PDF, DOC, DOCX)
      const validTypes = [
        "application/pdf",
        "application/msword",
        "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
      ]
      if (!validTypes.includes(file.type)) {
        setErrors((prev) => ({
          ...prev,
          resume: "Please upload a PDF or Word document",
        }))
        return
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        setErrors((prev) => ({
          ...prev,
          resume: "File size should be less than 5MB",
        }))
        return
      }

      setResumeFile(file)

      // Clear error
      if (errors.resume) {
        setErrors((prev) => {
          const newErrors = { ...prev }
          delete newErrors.resume
          return newErrors
        })
      }
    }
  }

  // Trigger file input click
  const handleUploadClick = () => {
    fileInputRef.current?.click()
  }

  // Remove uploaded file
  const handleRemoveFile = () => {
    setResumeFile(null)
    if (fileInputRef.current) {
      fileInputRef.current.value = ""
    }
  }

  // Validate form
  const validateForm = () => {
    const newErrors: { [key: string]: string } = {}

    if (!formData.fullName.trim()) {
      newErrors.fullName = "Full name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address"
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = "Phone number is required"
    } else if (!/^\+?[0-9\s\-()]{8,20}$/.test(formData.phoneNumber)) {
      newErrors.phoneNumber = "Please enter a valid phone number"
    }

    if (!resumeFile) {
      newErrors.resume = "Resume is required"
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      console.log("Validating form data...");
      
      // Prepare the EmailJS template parameters without the resume first
      const templateParams = {
        to_name: "Recruitment Team",
        from_name: formData.fullName || "Applicant", // Prevent empty name
        reply_to: formData.email,
        email: formData.email,
        phone: formData.phoneNumber || "Not provided", // Prevent empty phone
        position: job.title,
        cover_letter: formData.coverLetter || "No cover letter provided",
        resume_name: resumeFile ? resumeFile.name : "No resume uploaded",
        message: `Application for ${job.title} position from ${formData.fullName}. Please contact the applicant to request their resume directly.`,
      };

      console.log("Sending application via EmailJS...");
      
      // First attempt: Send without the resume
      const response = await emailjs.send(
        'service_ailyf44',
        'template_vnrx57h',
        templateParams,
        '6h0LJpBECL5cQ4152'
      );

      console.log("EmailJS response:", response);
      
      // If the file exists, send a notification about it
      if (resumeFile) {
        console.log("Sending follow-up email for resume...");
        
        // Send a second email notifying that the candidate has a resume
        const followUpParams = {
          to_name: "Recruitment Team",
          from_name: formData.fullName,
          reply_to: formData.email,
          email: formData.email,
          phone: formData.phoneNumber,
          position: job.title,
          message: `${formData.fullName} has a resume available for the ${job.title} position. Please request it directly from the candidate at ${formData.email}.`,
        };
        
        await emailjs.send(
          'service_ailyf44',
          'template_vnrx57h',
          followUpParams,
          '6h0LJpBECL5cQ4152'
        );
      }

      // Handle successful submission
      setIsSubmitted(true);

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phoneNumber: "",
        coverLetter: "",
      });
      setResumeFile(null);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    } catch (error: any) {
      console.error("Error submitting application:", error);
      
      // More detailed error handling
      let errorMessage = "Failed to submit application. Please try again later.";
      
      if (error && error.text) {
        errorMessage = `Error: ${error.text}`;
      } else if (error && error.message) {
        errorMessage = `Error: ${error.message}`;
      } else if (typeof error === 'string') {
        errorMessage = `Error: ${error}`;
      } else {
        // Add this to handle the empty error object case
        errorMessage = "There was a problem with the form submission. Please try again or contact us directly.";
      }
      
      setSubmitError(errorMessage);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Enhanced convertFileToBase64 function
  const convertFileToBase64 = (file: File): Promise<string> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      
      reader.onload = () => {
        try {
          const result = reader.result as string;
          resolve(result);
        } catch (error) {
          reject(error);
        }
      };
      
      reader.onerror = (error) => {
        reject(error);
      };
      
      // Read as data URL which gives a base64 representation
      reader.readAsDataURL(file);
    });
  };

  return (
    <div className="min-h-screen pt-20 pb-16">
      <Navbar />
      <div className="container px-4 md:px-6">
        {/* Back button */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.3 }}
        >
          <button
            onClick={() => router.push("/careers")}
            className="inline-flex items-center text-primary hover:underline"
          >
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Careers
          </button>
        </motion.div>

        {/* Job header */}
        <motion.div
          className="mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">{job.title}</h1>
              <div className="flex flex-wrap items-center gap-4 mt-2 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Building2 className="h-4 w-4" />
                  <span>{job.department}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  <span>{job.type}</span>
                </div>
              </div>
            </div>
            <div>
              <div>
                <EnhancedButton 
                  size="lg" 
                  glowing 
                  onClick={() => setShowApplicationForm(true)}
                >
                  Apply Now
                </EnhancedButton>
              </div>
            </div>
          </div>

          {/* Job description */}
          <div className="bg-card border-2 border-primary/10 rounded-xl p-6 md:p-8 shadow-sm">
            <h2 className="text-xl font-bold mb-4">About This Role</h2>
            <p className="text-muted-foreground mb-8">{job.description}</p>

            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <BriefcaseBusiness className="mr-2 h-5 w-5 text-primary" />
                  Responsibilities
                </h3>
                <ul className="space-y-3">
                  {job.responsibilities.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold mb-4 flex items-center">
                  <CheckCircle2 className="mr-2 h-5 w-5 text-primary" />
                  Requirements
                </h3>
                <ul className="space-y-3">
                  {job.requirements.map((item, index) => (
                    <li key={index} className="flex items-start">
                      <CheckCircle2 className="h-5 w-5 text-primary mr-2 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </motion.div>

        
      </div>

      {/* Application Form Modal */}
      <AnimatePresence>
        {showApplicationForm && (
          <motion.div
            className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => !isSubmitting && !isSubmitted && setShowApplicationForm(false)}
          >
            <motion.div
              className="bg-card max-w-2xl w-full rounded-xl shadow-lg overflow-y-auto max-h-[90vh]"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
            >
              {isSubmitted ? (
                <div className="p-8 text-center">
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 200, damping: 10, delay: 0.2 }}
                    className="w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6"
                  >
                    <CheckCircle2 className="h-10 w-10 text-green-600 dark:text-green-400" />
                  </motion.div>

                  <h1 className="text-2xl font-bold mb-4">Application Submitted Successfully!</h1>
                  <p className="text-muted-foreground mb-8">
                    Thank you for your interest in joining our team. We've received your application and will review it
                    shortly. Our recruitment team will contact you if your qualifications match our requirements.
                  </p>

                  <EnhancedButton
                    onClick={() => {
                      setShowApplicationForm(false)
                      setIsSubmitted(false)
                    }}
                  >
                    Close
                  </EnhancedButton>
                </div>
              ) : (
                <div className="p-8">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold">Apply for {job.title}</h2>
                    <button
                      className="p-2 rounded-full hover:bg-muted"
                      onClick={() => !isSubmitting && setShowApplicationForm(false)}
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  {submitError && (
                    <div className="mb-6 p-4 bg-red-100 dark:bg-red-900/20 border border-red-300 dark:border-red-800 rounded-md text-red-800 dark:text-red-300 flex items-start">
                      <AlertCircle className="h-5 w-5 mr-2 flex-shrink-0 mt-0.5" />
                      <p>{submitError}</p>
                    </div>
                  )}

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <EnhancedInput
                      id="fullName"
                      type="text"
                      label="Full Name *"
                      icon={<User className="h-4 w-4" />}
                      value={formData.fullName}
                      onChange={handleInputChange}
                      error={errors.fullName}
                      required
                      disabled={isSubmitting}
                    />

                    <EnhancedInput
                      id="email"
                      type="email"
                      label="Email Address *"
                      icon={<Mail className="h-4 w-4" />}
                      value={formData.email}
                      onChange={handleInputChange}
                      error={errors.email}
                      placeholder="your.email@example.com"
                      required
                      disabled={isSubmitting}
                    />

                    <EnhancedInput
                      id="phoneNumber"
                      type="tel"
                      label="Phone Number *"
                      icon={<Phone className="h-4 w-4" />}
                      value={formData.phoneNumber}
                      onChange={handleInputChange}
                      error={errors.phoneNumber}
                      placeholder="+1 (123) 456-7890"
                      required
                      disabled={isSubmitting}
                    />

                    {/* Resume Upload */}
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Resume Upload *</label>
                      <div
                        className={`border-2 ${
                          errors.resume ? "border-red-500" : resumeFile ? "border-green-500" : "border-input"
                        } rounded-md p-4 transition-colors ${isSubmitting ? "opacity-70 cursor-not-allowed" : "cursor-pointer hover:bg-muted/50"}`}
                        onClick={() => !isSubmitting && handleUploadClick()}
                      >
                        <input
                          type="file"
                          ref={fileInputRef}
                          className="hidden"
                          accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                          onChange={handleFileChange}
                          disabled={isSubmitting}
                        />

                        {resumeFile ? (
                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <FileText className="h-5 w-5 text-green-500 mr-2" />
                              <span className="text-sm truncate max-w-[250px]">{resumeFile.name}</span>
                            </div>
                            {!isSubmitting && (
                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation()
                                  handleRemoveFile()
                                }}
                                className="p-1 rounded-full hover:bg-muted"
                              >
                                <X className="h-4 w-4 text-muted-foreground" />
                              </button>
                            )}
                          </div>
                        ) : (
                          <div className="flex flex-col items-center justify-center py-4">
                            <Upload className="h-8 w-8 text-muted-foreground mb-2" />
                            <p className="text-sm font-medium">Click to upload your resume</p>
                            <p className="text-xs text-muted-foreground mt-1">PDF or Word documents (Max 5MB)</p>
                          </div>
                        )}
                      </div>
                      {errors.resume && <p className="text-xs text-red-500">{errors.resume}</p>}
                    </div>

                    <EnhancedTextarea
                      id="coverLetter"
                      label="Cover Letter (Optional)"
                      value={formData.coverLetter}
                      onChange={handleInputChange}
                      placeholder="Tell us why you're interested in this position and what makes you a great fit..."
                      disabled={isSubmitting}
                    />

                    <div className="flex justify-center mt-4">
                      <ConfettiButton>
                        <div>
                          <EnhancedButton
                            type="submit"
                            size="lg"
                            className="gap-2 min-w-[200px]"
                            glowing
                            arrowAnimation
                            disabled={isSubmitting}
                          >
                            {isSubmitting ? "Submitting..." : "Submit Application"}
                            {!isSubmitting && <ArrowRight className="h-4 w-4" />}
                          </EnhancedButton>
                        </div>
                      </ConfettiButton>
                    </div>
                  </form>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
