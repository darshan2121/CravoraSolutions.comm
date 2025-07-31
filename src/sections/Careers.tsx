import React, { useState } from 'react';
import { Section } from '../components/ui/Section';
import { GradientText } from '../components/ui/GradientText';
import { X, MapPin, Clock, Users, Calendar } from 'lucide-react';

interface JobPosition {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
  experience: string;
  description: string;
  requirements: string[];
  benefits: string[];
  postedDate: string;
}

const jobPositions: JobPosition[] = [
  {
    id: '1',
    title: 'Senior Full Stack Developer',
    department: 'Engineering',
    location: 'Ahmedabad, India',
    type: 'Full-time',
    experience: '3-5 years',
    description: 'We are looking for a passionate Senior Full Stack Developer to join our engineering team. You will be responsible for designing, developing, and maintaining scalable web applications using modern technologies.',
    requirements: [
      'Strong experience with React, Node.js, and TypeScript',
      'Experience with cloud platforms (AWS/Azure/GCP)',
      'Knowledge of database design and optimization',
      'Experience with CI/CD pipelines',
      'Strong problem-solving and communication skills'
    ],
    benefits: [
      'Competitive salary and benefits',
      'Flexible work hours and remote options',
      'Professional development opportunities',
      'Health insurance and wellness programs',
      'Modern office with latest equipment'
    ],
    postedDate: '2024-01-15'
  },
  {
    id: '2',
    title: 'UI/UX Designer',
    department: 'Design',
    location: 'Ahmedabad, India',
    type: 'Full-time',
    experience: '2-4 years',
    description: 'Join our creative team as a UI/UX Designer and help us create exceptional user experiences. You will work closely with product managers and developers to design intuitive and beautiful interfaces.',
    requirements: [
      'Proficiency in Figma, Sketch, or Adobe Creative Suite',
      'Strong understanding of user-centered design principles',
      'Experience with design systems and component libraries',
      'Knowledge of accessibility standards',
      'Portfolio showcasing web and mobile designs'
    ],
    benefits: [
      'Creative and collaborative work environment',
      'Latest design tools and resources',
      'Opportunity to work on diverse projects',
      'Regular design workshops and training',
      'Flexible work arrangements'
    ],
    postedDate: '2024-01-10'
  },
  {
    id: '3',
    title: 'DevOps Engineer',
    department: 'Operations',
    location: 'Ahmedabad, India',
    type: 'Full-time',
    experience: '2-4 years',
    description: 'We are seeking a DevOps Engineer to help us build and maintain our infrastructure. You will be responsible for automating deployment processes and ensuring system reliability.',
    requirements: [
      'Experience with Docker, Kubernetes, and cloud platforms',
      'Knowledge of CI/CD tools (Jenkins, GitLab CI, etc.)',
      'Experience with monitoring and logging tools',
      'Understanding of security best practices',
      'Scripting skills (Python, Bash, etc.)'
    ],
    benefits: [
      'Exposure to cutting-edge technologies',
      'Opportunity to work with global teams',
      'Continuous learning and certification support',
      'Competitive compensation package',
      'Work-life balance initiatives'
    ],
    postedDate: '2024-01-08'
  },
  {
    id: '4',
    title: 'Product Manager',
    department: 'Product',
    location: 'Ahmedabad, India',
    type: 'Full-time',
    experience: '3-5 years',
    description: 'Join our product team to drive the development of innovative digital solutions. You will be responsible for product strategy, roadmap planning, and cross-functional team coordination.',
    requirements: [
      'Experience in product management for digital products',
      'Strong analytical and strategic thinking skills',
      'Experience with agile methodologies',
      'Excellent communication and leadership abilities',
      'Technical background or understanding preferred'
    ],
    benefits: [
      'Leadership and career growth opportunities',
      'Exposure to diverse product domains',
      'Competitive salary with performance bonuses',
      'Professional development programs',
      'Modern office environment'
    ],
    postedDate: '2024-01-05'
  }
];

// Job Details Modal Component
const JobDetailsModal: React.FC<{ job: JobPosition | null; isOpen: boolean; onClose: () => void; onApply: (job: JobPosition) => void }> = ({ job, isOpen, onClose, onApply }) => {
  if (!isOpen || !job) return null;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl">
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-6 rounded-t-2xl">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{job.title}</h2>
              <div className="flex items-center gap-4 mt-2 text-gray-600">
                <div className="flex items-center gap-1">
                  <Users className="w-4 h-4" />
                  <span>{job.department}</span>
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  <span>{job.location}</span>
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  <span>{job.experience}</span>
                </div>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-6 h-6 text-gray-500" />
            </button>
          </div>
          
          {/* Job Type Badge */}
          <div className="mt-4">
            <span className="px-3 py-1 rounded-full text-sm font-semibold bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] text-white">
              {job.type}
            </span>
            <span className="ml-4 text-sm text-gray-500">
              Posted: {formatDate(job.postedDate)}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Description */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Job Description</h3>
            <p className="text-gray-700 leading-relaxed">{job.description}</p>
          </div>

          {/* Requirements */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Requirements</h3>
            <ul className="space-y-2">
              {job.requirements.map((req, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#A259C6] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Benefits */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Benefits</h3>
            <ul className="space-y-2">
              {job.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start gap-3">
                  <div className="w-2 h-2 bg-[#7B2FF2] rounded-full mt-2 flex-shrink-0"></div>
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Apply Button */}
          <div className="flex gap-4 pt-6 border-t border-gray-200">
            <button
              onClick={() => onApply(job)}
              className="flex-1 px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] hover:scale-105 transition-all duration-300"
            >
              Apply Now
            </button>
            <button
              onClick={onClose}
              className="px-6 py-3 rounded-full font-semibold text-[#A259C6] border-2 border-[#A259C6] hover:bg-[#A259C6] hover:text-white transition-all duration-300"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

// Application Form Modal Component
const ApplicationFormModal: React.FC<{ job: JobPosition | null; isOpen: boolean; onClose: () => void }> = ({ job, isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    experience: '',
    portfolio: '',
    coverLetter: '',
    resume: null as File | null
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [step, setStep] = useState(1);

  if (!isOpen || !job) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({
        ...formData,
        resume: e.target.files[0]
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Show success message
    alert('Application submitted successfully! We will contact you soon.');
    setIsSubmitting(false);
    onClose();
    setFormData({
      firstName: '',
      lastName: '',
      email: '',
      phone: '',
      experience: '',
      portfolio: '',
      coverLetter: '',
      resume: null
    });
    setStep(1);
  };

  const nextStep = () => setStep(step + 1);
  const prevStep = () => setStep(step - 1);

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-2 sm:p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[95vh] sm:max-h-[90vh] overflow-y-auto shadow-2xl">
                  {/* Header */}
          <div className="sticky top-0 bg-white border-b border-gray-200 p-4 sm:p-6 rounded-t-2xl">
            <div className="flex items-center justify-between">
              <div className="flex-1 min-w-0">
                <h2 className="text-lg sm:text-2xl font-bold text-gray-900 truncate">Apply for {job.title}</h2>
                <p className="text-gray-600 mt-1 text-sm sm:text-base">{job.department} • {job.location}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors touch-manipulation ml-2 flex-shrink-0"
              >
                <X className="w-5 h-5 sm:w-6 sm:h-6 text-gray-500" />
              </button>
            </div>
          
          {/* Progress Steps */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <div className={`flex items-center ${step >= 1 ? 'text-[#A259C6]' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 1 ? 'bg-[#A259C6] text-white' : 'bg-gray-200'}`}>
                  1
                </div>
                <span className="ml-2 text-sm">Personal Info</span>
              </div>
              <div className={`flex-1 h-1 mx-4 ${step >= 2 ? 'bg-[#A259C6]' : 'bg-gray-200'}`}></div>
              <div className={`flex items-center ${step >= 2 ? 'text-[#A259C6]' : 'text-gray-400'}`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${step >= 2 ? 'bg-[#A259C6] text-white' : 'bg-gray-200'}`}>
                  2
                </div>
                <span className="ml-2 text-sm">Experience</span>
              </div>
            </div>
          </div>
        </div>

                   {/* Form */}
           <form onSubmit={handleSubmit} className="p-4 sm:p-6">
          {step === 1 && (
            <div className="space-y-6">
                               <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">First Name *</label>
                     <input
                       type="text"
                       name="firstName"
                       value={formData.firstName}
                       onChange={handleInputChange}
                       required
                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent text-base"
                     />
                   </div>
                   <div>
                     <label className="block text-sm font-medium text-gray-700 mb-2">Last Name *</label>
                     <input
                       type="text"
                       name="lastName"
                       value={formData.lastName}
                       onChange={handleInputChange}
                       required
                       className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent text-base"
                     />
                   </div>
                 </div>
              
                               <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Email *</label>
                   <input
                     type="email"
                     name="email"
                     value={formData.email}
                     onChange={handleInputChange}
                     required
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent text-base"
                   />
                 </div>

                 <div>
                   <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number *</label>
                   <input
                     type="tel"
                     name="phone"
                     value={formData.phone}
                     onChange={handleInputChange}
                     required
                     className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent text-base"
                   />
                 </div>
              
                               <div className="flex justify-end">
                   <button
                     type="button"
                     onClick={nextStep}
                     disabled={!formData.firstName || !formData.lastName || !formData.email || !formData.phone}
                     className="px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation min-h-[44px] flex items-center justify-center"
                   >
                     Next Step
                   </button>
                 </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Years of Experience *</label>
                <select
                  name="experience"
                  value={formData.experience}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent"
                >
                  <option value="">Select experience</option>
                  <option value="0-1">0-1 years</option>
                  <option value="1-3">1-3 years</option>
                  <option value="3-5">3-5 years</option>
                  <option value="5-8">5-8 years</option>
                  <option value="8+">8+ years</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Portfolio/Website</label>
                <input
                  type="url"
                  name="portfolio"
                  value={formData.portfolio}
                  onChange={handleInputChange}
                  placeholder="https://your-portfolio.com"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Cover Letter</label>
                <textarea
                  name="coverLetter"
                  value={formData.coverLetter}
                  onChange={handleInputChange}
                  rows={4}
                  placeholder="Tell us why you're interested in this position..."
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Resume/CV *</label>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  onChange={handleFileChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#A259C6] focus:border-transparent file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#A259C6] file:text-white hover:file:bg-[#7B2FF2]"
                />
                <p className="text-sm text-gray-500 mt-1">Accepted formats: PDF, DOC, DOCX (Max 5MB)</p>
              </div>
              
                               <div className="flex flex-col sm:flex-row justify-between gap-3">
                   <button
                     type="button"
                     onClick={prevStep}
                     className="px-6 py-3 rounded-lg font-semibold text-[#A259C6] border-2 border-[#A259C6] hover:bg-[#A259C6] hover:text-white active:scale-95 transition-all duration-300 touch-manipulation min-h-[44px] flex items-center justify-center"
                   >
                     Previous
                   </button>
                   <button
                     type="submit"
                     disabled={isSubmitting || !formData.experience || !formData.resume}
                     className="px-6 py-3 rounded-lg font-semibold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] hover:scale-105 active:scale-95 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed touch-manipulation min-h-[44px] flex items-center justify-center"
                   >
                     {isSubmitting ? 'Submitting...' : 'Submit Application'}
                   </button>
                 </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
};

export const Careers: React.FC = () => {
  const [selectedDepartment, setSelectedDepartment] = useState('all');
  const [selectedType, setSelectedType] = useState('all');
  const [selectedJob, setSelectedJob] = useState<JobPosition | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isApplicationModalOpen, setIsApplicationModalOpen] = useState(false);
  const [applicationJob, setApplicationJob] = useState<JobPosition | null>(null);

  const departments = ['all', 'Engineering', 'Design', 'Operations', 'Product'];
  const jobTypes = ['all', 'Full-time', 'Part-time', 'Contract', 'Internship'];

  const filteredJobs = jobPositions.filter(job => {
    const departmentMatch = selectedDepartment === 'all' || job.department === selectedDepartment;
    const typeMatch = selectedType === 'all' || job.type === selectedType;
    return departmentMatch && typeMatch;
  });

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleApplyNow = (jobId: string) => {
    const job = jobPositions.find(job => job.id === jobId);
    if (job) {
      setApplicationJob(job);
      setIsApplicationModalOpen(true);
    }
  };

  const handleApplyFromModal = (job: JobPosition) => {
    setSelectedJob(null);
    setIsModalOpen(false);
    setApplicationJob(job);
    setIsApplicationModalOpen(true);
  };

  const handleViewDetails = (jobId: string) => {
    const job = jobPositions.find(job => job.id === jobId);
    if (job) {
      setSelectedJob(job);
      setIsModalOpen(true);
    }
  };

  const handleSendResume = () => {
    // Open email with resume submission
    window.open('mailto:hello@cravora.com?subject=Resume Submission for Future Opportunities', '_blank');
  };

  const handleContactClick = () => {
    // Scroll to contact section
    scrollToSection('cta');
  };

  return (
    <div className="w-full">
      {/* Job Details Modal */}
      <JobDetailsModal 
        job={selectedJob} 
        isOpen={isModalOpen} 
        onClose={() => {
          setIsModalOpen(false);
          setSelectedJob(null);
        }}
        onApply={handleApplyFromModal}
      />

      {/* Application Form Modal */}
      <ApplicationFormModal
        job={applicationJob}
        isOpen={isApplicationModalOpen}
        onClose={() => {
          setIsApplicationModalOpen(false);
          setApplicationJob(null);
        }}
      />

      {/* Hero Section */}
      <div className="w-full py-20 px-4 flex flex-col items-center justify-center relative overflow-hidden bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
        {/* Professional background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23A259C6' fill-opacity='0.1'%3E%3Crect x='20' y='20' width='20' height='20' rx='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: '60px 60px'
          }}></div>
        </div>
        
        {/* Subtle animated elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-2 h-2 bg-[#A259C6] rounded-full animate-pulse" style={{ animationDuration: '4s' }}></div>
          <div className="absolute top-40 right-20 w-3 h-3 bg-[#7B2FF2] rounded-full animate-pulse" style={{ animationDuration: '6s', animationDelay: '2s' }}></div>
          <div className="absolute bottom-20 left-20 w-2 h-2 bg-[#38BDF8] rounded-full animate-pulse" style={{ animationDuration: '5s', animationDelay: '1s' }}></div>
        </div>
        
        <div className="relative z-10 text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-8">
              <div className="w-2 h-2 bg-[#A259C6] rounded-full animate-pulse" style={{ animationDuration: '2s' }}></div>
              <span className="text-white/90 text-sm font-medium">We're Hiring!</span>
            </div>
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 drop-shadow-lg leading-tight">
            <span>Join Our</span>
            <br />
            <span className="bg-gradient-to-r from-[#A259C6] via-[#7B2FF2] to-[#38BDF8] bg-clip-text text-transparent">
              Innovation Team
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-white/90 font-medium max-w-3xl mx-auto mb-8 leading-relaxed">
            Build the future with us. We're looking for passionate individuals who want to make a difference through technology and innovation.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
            <button 
              onClick={() => scrollToSection('job-listings')}
              className="px-8 py-4 rounded-full font-bold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-lg hover:scale-105 transition-all duration-300 text-lg"
            >
              View Open Positions
            </button>
            <button 
              onClick={() => scrollToSection('culture')}
              className="px-8 py-4 rounded-full font-bold text-white/90 border-2 border-white/30 hover:bg-white/10 transition-all duration-300 text-lg"
            >
              Learn About Culture
            </button>
          </div>
          
          {/* Quick stats */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">{jobPositions.length}</div>
              <div className="text-white/70 text-sm">Open Positions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">4</div>
              <div className="text-white/70 text-sm">Departments</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-white mb-1">100%</div>
              <div className="text-white/70 text-sm">Remote Friendly</div>
            </div>
          </div>
        </div>
      </div>

      {/* Culture Section */}
      <Section id="culture" className="py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Our <GradientText>Culture</GradientText>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We believe in fostering a culture of innovation, collaboration, and continuous learning. Join a team that values creativity and empowers you to grow.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?w=100&h=100&fit=crop&crop=center" 
                alt="Innovation"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Innovation First</h3>
              <p className="text-gray-600">We encourage creative thinking and innovative solutions to complex problems.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=100&h=100&fit=crop&crop=center" 
                alt="Collaboration"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Team Collaboration</h3>
              <p className="text-gray-600">Work with talented individuals in a supportive and collaborative environment.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=100&h=100&fit=crop&crop=center" 
                alt="Learning"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Continuous Learning</h3>
              <p className="text-gray-600">Access to training, conferences, and resources for continuous skill development.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100 text-center">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=100&h=100&fit=crop&crop=center" 
                alt="Work-Life Balance"
                className="w-16 h-16 rounded-full object-cover mx-auto mb-6 shadow-md"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Work-Life Balance</h3>
              <p className="text-gray-600">Flexible hours, remote work options, and a healthy work environment.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* Job Listings */}
      <Section id="job-listings" className="py-20 bg-gray-50">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Open <GradientText>Positions</GradientText>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Find the perfect role that matches your skills and career aspirations. We're always looking for talented individuals to join our team.
            </p>
          </div>
          
          {/* Filters */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12 px-4 sm:px-0">
            <div className="flex flex-col sm:flex-row gap-2">
              <span className="text-gray-700 font-medium text-sm sm:text-base mb-2 sm:mb-0">Department:</span>
              <div className="flex flex-wrap gap-2">
                {departments.map(dept => (
                  <button
                    key={dept}
                    onClick={() => setSelectedDepartment(dept)}
                    className={`px-3 sm:px-4 py-2 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 touch-manipulation min-h-[40px] flex items-center justify-center ${
                      selectedDepartment === dept
                        ? 'bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-100 active:bg-gray-200 border border-gray-200'
                    }`}
                  >
                    {dept === 'all' ? 'All' : dept}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-2">
              <span className="text-gray-700 font-medium text-sm sm:text-base mb-2 sm:mb-0">Type:</span>
              <div className="flex flex-wrap gap-2">
                {jobTypes.map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`px-3 sm:px-4 py-2 sm:py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-200 touch-manipulation min-h-[40px] flex items-center justify-center ${
                      selectedType === type
                        ? 'bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] text-white shadow-lg'
                        : 'bg-white text-gray-700 hover:bg-gray-100 active:bg-gray-200 border border-gray-200'
                    }`}
                  >
                    {type === 'all' ? 'All' : type}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Job Cards */}
          <div className="space-y-6 px-4 sm:px-0">
            {filteredJobs.map(job => (
              <div key={job.id} className="bg-white rounded-2xl shadow-lg border border-gray-100 p-4 sm:p-8 hover:shadow-xl transition-all duration-300">
                <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 sm:gap-6">
                  <div className="flex-1">
                    <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-4">
                      <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{job.title}</h3>
                      <span className="px-3 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] text-white w-fit">
                        {job.type}
                      </span>
                    </div>
                    
                    <div className="flex flex-col sm:flex-wrap sm:flex-row items-start sm:items-center gap-2 sm:gap-6 text-gray-600 mb-4">
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                        </svg>
                        <span className="text-sm sm:text-base">{job.department}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                        </svg>
                        <span className="text-sm sm:text-base">{job.location}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="text-sm sm:text-base">{job.experience}</span>
                      </div>
                    </div>
                    
                    <p className="text-gray-600 mb-4 text-sm sm:text-base">{job.description}</p>
                    
                    <div className="flex items-center gap-4 text-sm text-gray-500">
                      <span>Posted: {formatDate(job.postedDate)}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-row sm:flex-col gap-3 w-full sm:w-auto">
                    <button 
                      onClick={() => handleApplyNow(job.id)}
                      className="flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-full font-semibold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] hover:scale-105 active:scale-95 transition-all duration-300 touch-manipulation min-h-[44px] flex items-center justify-center text-sm sm:text-base"
                    >
                      Apply Now
                    </button>
                    <button 
                      onClick={() => handleViewDetails(job.id)}
                      className="flex-1 sm:flex-none px-4 sm:px-6 py-3 rounded-full font-semibold text-[#A259C6] border-2 border-[#A259C6] hover:bg-[#A259C6] hover:text-white active:scale-95 transition-all duration-300 touch-manipulation min-h-[44px] flex items-center justify-center text-sm sm:text-base"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>
            ))}
            
            {filteredJobs.length === 0 && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-gradient-to-br from-[#A259C6] to-[#7B2FF2] rounded-full flex items-center justify-center mx-auto mb-6">
                  <svg className="w-12 h-12 text-white" fill="none" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">No positions found</h3>
                <p className="text-gray-600">Try adjusting your filters or check back later for new opportunities.</p>
              </div>
            )}
          </div>
        </div>
      </Section>

      {/* Benefits Section */}
      <Section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Why <GradientText>Join Us</GradientText>
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              We offer comprehensive benefits and opportunities to help you thrive both personally and professionally.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=80&h=80&fit=crop&crop=center" 
                alt="Compensation"
                className="w-12 h-12 rounded-xl object-cover mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Competitive Compensation</h3>
              <p className="text-gray-600">Attractive salary packages with performance bonuses and equity options.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=80&h=80&fit=crop&crop=center" 
                alt="Health"
                className="w-12 h-12 rounded-xl object-cover mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Health & Wellness</h3>
              <p className="text-gray-600">Comprehensive health insurance, wellness programs, and mental health support.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=80&h=80&fit=crop&crop=center" 
                alt="Learning"
                className="w-12 h-12 rounded-xl object-cover mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Learning & Development</h3>
              <p className="text-gray-600">Access to courses, conferences, and resources for continuous skill development.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=80&h=80&fit=crop&crop=center" 
                alt="Flexible Work"
                className="w-12 h-12 rounded-xl object-cover mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Flexible Work</h3>
              <p className="text-gray-600">Remote work options, flexible hours, and a modern office environment.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=80&h=80&fit=crop&crop=center" 
                alt="Team Events"
                className="w-12 h-12 rounded-xl object-cover mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Team Events</h3>
              <p className="text-gray-600">Regular team building activities, social events, and celebrations.</p>
            </div>
            
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-2xl p-8 shadow-lg border border-gray-100">
              <img 
                src="https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=80&h=80&fit=crop&crop=center" 
                alt="Technology"
                className="w-12 h-12 rounded-xl object-cover mb-6"
              />
              <h3 className="text-xl font-bold text-gray-900 mb-4">Latest Technology</h3>
              <p className="text-gray-600">Work with cutting-edge tools and technologies in a modern development environment.</p>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section id="cta" className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Ready to <GradientText>Join Us</GradientText>?
          </h2>
          <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
            Don't see the perfect role? Send us your resume and we'll keep you in mind for future opportunities.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button 
              onClick={() => scrollToSection('job-listings')}
              className="px-8 py-4 rounded-full font-bold text-white bg-gradient-to-r from-[#A259C6] to-[#7B2FF2] shadow-lg hover:scale-105 transition-all duration-300 text-lg"
            >
              Apply Now
            </button>
            <button 
              onClick={handleSendResume}
              className="px-8 py-4 rounded-full font-bold text-[#A259C6] border-2 border-[#A259C6] hover:bg-[#A259C6] hover:text-white transition-all duration-300 text-lg"
            >
              Send Resume
            </button>
          </div>
        </div>
      </Section>
    </div>
  );
};