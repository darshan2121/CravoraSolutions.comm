import { blogImages, teamImages } from '../utils/blogImages';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  author: {
    name: string;
    avatar: string;
    role: string;
  };
  publishedAt: string;
  updatedAt: string;
  readTime: number;
  category: string;
  tags: string[];
  featured: boolean;
  thumbnail: string;
  seo: {
    metaTitle: string;
    metaDescription: string;
    keywords: string[];
  };
}

export const blogCategories = [
  { id: 'technology', name: 'Technology', color: '#A259C6' },
  { id: 'ai-ml', name: 'AI/ML', color: '#7B2FF2' },
  { id: 'case-studies', name: 'Case Studies', color: '#38BDF8' },
  { id: 'ui-ux', name: 'UI/UX', color: '#10B981' },
  { id: 'development', name: 'Development', color: '#F59E0B' },
  { id: 'business', name: 'Business', color: '#EF4444' },
];

export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: 'Building Scalable Web Applications with Modern Architecture',
    slug: 'building-scalable-web-applications',
    excerpt: 'Learn how to design and implement scalable web applications using microservices, cloud-native architecture, and modern development practices.',
    content: `
      <h2>Introduction</h2>
      <p>In today's digital landscape, building scalable web applications is crucial for business success. This comprehensive guide explores modern architectural patterns and best practices.</p>
      
      <h2>Microservices Architecture</h2>
      <p>Microservices have revolutionized how we build applications. By breaking down monolithic applications into smaller, independent services, we achieve better scalability and maintainability.</p>
      
      <h2>Cloud-Native Development</h2>
      <p>Leveraging cloud platforms like AWS, Azure, or Google Cloud enables automatic scaling, improved reliability, and reduced operational overhead.</p>
      
      <h2>Best Practices</h2>
      <ul>
        <li>Implement proper API design patterns</li>
        <li>Use containerization with Docker</li>
        <li>Implement CI/CD pipelines</li>
        <li>Monitor application performance</li>
        <li>Ensure security best practices</li>
      </ul>
      
      <h2>Conclusion</h2>
      <p>Building scalable applications requires careful planning and implementation of modern architectural patterns. By following these guidelines, you can create robust, scalable solutions.</p>
    `,
    author: {
      name: 'Rahul Sharma',
      avatar: teamImages['Rahul Sharma'],
      role: 'Lead Software Architect'
    },
    publishedAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    readTime: 8,
    category: 'technology',
    tags: ['Web Development', 'Architecture', 'Scalability', 'Microservices'],
    featured: true,
    thumbnail: blogImages['scalable-web-apps'],
    seo: {
      metaTitle: 'Building Scalable Web Applications - Cravora Solutions',
      metaDescription: 'Learn how to build scalable web applications using modern architecture patterns and best practices.',
      keywords: ['web development', 'scalability', 'microservices', 'architecture']
    }
  },
  {
    id: '2',
    title: 'AI-Powered Customer Experience: A Complete Guide',
    slug: 'ai-powered-customer-experience',
    excerpt: 'Discover how artificial intelligence is transforming customer experience and learn practical implementation strategies for your business.',
    content: `
      <h2>The AI Revolution in CX</h2>
      <p>Artificial Intelligence is reshaping how businesses interact with customers. From chatbots to personalized recommendations, AI is creating more engaging and efficient customer experiences.</p>
      
      <h2>Key AI Technologies</h2>
      <ul>
        <li>Natural Language Processing (NLP)</li>
        <li>Machine Learning for Personalization</li>
        <li>Computer Vision for Visual Search</li>
        <li>Predictive Analytics</li>
      </ul>
      
      <h2>Implementation Strategy</h2>
      <p>Successfully implementing AI in customer experience requires a strategic approach, starting with data collection and ending with continuous optimization.</p>
    `,
    author: {
      name: 'Priya Patel',
      avatar: teamImages['Priya Patel'],
      role: 'AI/ML Specialist'
    },
    publishedAt: '2024-01-10T14:30:00Z',
    updatedAt: '2024-01-10T14:30:00Z',
    readTime: 6,
    category: 'ai-ml',
    tags: ['AI', 'Customer Experience', 'Machine Learning', 'Automation'],
    featured: false,
    thumbnail: blogImages['ai-customer-experience'],
    seo: {
      metaTitle: 'AI-Powered Customer Experience Guide - Cravora Solutions',
      metaDescription: 'Learn how AI is transforming customer experience and discover implementation strategies for your business.',
      keywords: ['AI', 'customer experience', 'machine learning', 'automation']
    }
  },
  {
    id: '3',
    title: 'E-commerce Success Story: 300% Revenue Growth',
    slug: 'ecommerce-success-story',
    excerpt: 'How we helped a leading e-commerce platform achieve 300% revenue growth through digital transformation and optimization.',
    content: `
      <h2>Client Challenge</h2>
      <p>Our client, a mid-sized e-commerce platform, was struggling with slow performance, poor user experience, and declining conversion rates.</p>
      
      <h2>Our Solution</h2>
      <p>We implemented a comprehensive digital transformation strategy including:</p>
      <ul>
        <li>Performance optimization</li>
        <li>UI/UX redesign</li>
        <li>Mobile-first approach</li>
        <li>Advanced analytics implementation</li>
      </ul>
      
      <h2>Results</h2>
      <p>The transformation resulted in 300% revenue growth, 50% improvement in page load times, and 40% increase in conversion rates.</p>
    `,
    author: {
      name: 'Amit Kumar',
      avatar: teamImages['Amit Kumar'],
      role: 'Senior Project Manager'
    },
    publishedAt: '2024-01-05T09:15:00Z',
    updatedAt: '2024-01-05T09:15:00Z',
    readTime: 5,
    category: 'case-studies',
    tags: ['E-commerce', 'Digital Transformation', 'Performance', 'Growth'],
    featured: false,
    thumbnail: blogImages['ecommerce-success'],
    seo: {
      metaTitle: 'E-commerce Success Story: 300% Revenue Growth - Cravora Solutions',
      metaDescription: 'Discover how we helped an e-commerce platform achieve 300% revenue growth through digital transformation.',
      keywords: ['e-commerce', 'digital transformation', 'revenue growth', 'case study']
    }
  },
  {
    id: '4',
    title: 'Designing for Accessibility: Inclusive UX Best Practices',
    slug: 'designing-for-accessibility',
    excerpt: 'Learn essential accessibility principles and how to create inclusive user experiences that work for everyone.',
    content: `
      <h2>Why Accessibility Matters</h2>
      <p>Accessibility is not just a legal requirement—it's a fundamental aspect of good design that ensures your products work for everyone.</p>
      
      <h2>WCAG Guidelines</h2>
      <p>Understanding and implementing Web Content Accessibility Guidelines (WCAG) is crucial for creating accessible digital experiences.</p>
      
      <h2>Best Practices</h2>
      <ul>
        <li>Use proper color contrast ratios</li>
        <li>Implement keyboard navigation</li>
        <li>Provide alternative text for images</li>
        <li>Ensure screen reader compatibility</li>
      </ul>
    `,
    author: {
      name: 'Neha Singh',
      avatar: teamImages['Neha Singh'],
      role: 'UX Designer'
    },
    publishedAt: '2024-01-01T11:45:00Z',
    updatedAt: '2024-01-01T11:45:00Z',
    readTime: 7,
    category: 'ui-ux',
    tags: ['Accessibility', 'UX Design', 'Inclusive Design', 'WCAG'],
    featured: false,
    thumbnail: blogImages['accessibility-design'],
    seo: {
      metaTitle: 'Designing for Accessibility: Inclusive UX Best Practices - Cravora Solutions',
      metaDescription: 'Learn essential accessibility principles and create inclusive user experiences that work for everyone.',
      keywords: ['accessibility', 'UX design', 'inclusive design', 'WCAG']
    }
  },
  {
    id: '5',
    title: 'React Performance Optimization Techniques',
    slug: 'react-performance-optimization',
    excerpt: 'Master React performance optimization with proven techniques for faster, more efficient applications.',
    content: `
      <h2>Performance Fundamentals</h2>
      <p>React performance optimization starts with understanding the fundamentals of how React works and identifying common bottlenecks.</p>
      
      <h2>Optimization Techniques</h2>
      <ul>
        <li>Code splitting and lazy loading</li>
        <li>Memoization with React.memo</li>
        <li>Virtual scrolling for large lists</li>
        <li>Bundle optimization</li>
      </ul>
      
      <h2>Tools and Monitoring</h2>
      <p>Use React DevTools, Lighthouse, and other performance monitoring tools to identify and fix performance issues.</p>
    `,
    author: {
      name: 'Vikram Mehta',
      avatar: teamImages['Vikram Mehta'],
      role: 'Frontend Developer'
    },
    publishedAt: '2023-12-28T16:20:00Z',
    updatedAt: '2023-12-28T16:20:00Z',
    readTime: 9,
    category: 'development',
    tags: ['React', 'Performance', 'Frontend', 'Optimization'],
    featured: false,
    thumbnail: blogImages['react-performance'],
    seo: {
      metaTitle: 'React Performance Optimization Techniques - Cravora Solutions',
      metaDescription: 'Master React performance optimization with proven techniques for faster, more efficient applications.',
      keywords: ['React', 'performance', 'frontend', 'optimization']
    }
  },
  {
    id: '6',
    title: 'Digital Transformation in Manufacturing: A Success Story',
    slug: 'digital-transformation-manufacturing',
    excerpt: 'How we helped a traditional manufacturing company embrace digital transformation and increase efficiency by 200%.',
    content: `
      <h2>The Challenge</h2>
      <p>A traditional manufacturing company was struggling with manual processes, lack of real-time data, and inefficient operations.</p>
      
      <h2>Digital Solutions</h2>
      <p>We implemented IoT sensors, real-time monitoring systems, and predictive maintenance solutions to transform their operations.</p>
      
      <h2>Results</h2>
      <p>The digital transformation resulted in 200% efficiency improvement, 30% cost reduction, and 50% faster decision-making.</p>
    `,
    author: {
      name: 'Rajesh Verma',
      avatar: teamImages['Rajesh Verma'],
      role: 'Digital Transformation Lead'
    },
    publishedAt: '2023-12-25T13:10:00Z',
    updatedAt: '2023-12-25T13:10:00Z',
    readTime: 6,
    category: 'business',
    tags: ['Digital Transformation', 'Manufacturing', 'IoT', 'Efficiency'],
    featured: false,
    thumbnail: blogImages['manufacturing-digital'],
    seo: {
      metaTitle: 'Digital Transformation in Manufacturing Success Story - Cravora Solutions',
      metaDescription: 'How we helped a manufacturing company achieve 200% efficiency improvement through digital transformation.',
      keywords: ['digital transformation', 'manufacturing', 'IoT', 'efficiency']
    }
  }
];

export const getFeaturedPosts = () => blogPosts.filter(post => post.featured);
export const getPostsByCategory = (category: string) => blogPosts.filter(post => post.category === category);
export const getPostBySlug = (slug: string) => blogPosts.find(post => post.slug === slug);
export const getRecentPosts = (limit: number = 6) => blogPosts.slice(0, limit); 