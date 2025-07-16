import React from 'react';
import { BookOpen, Users, MessageCircle, Search, Shield, Clock, Globe, Code, Database, Smartphone } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const Presentation = () => {
  return (
    <div className="max-w-4xl mx-auto p-8 bg-background text-foreground print:p-4">
      {/* Title Slide */}
      <div className="text-center mb-16 page-break-after">
        <div className="flex items-center justify-center space-x-4 mb-8">
          <BookOpen className="h-16 w-16 text-primary" />
          <h1 className="text-6xl font-bold bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Pustak
          </h1>
        </div>
        <p className="text-2xl text-muted-foreground mb-8">
          A Movement to Bring Back the Joy of Reading
        </p>
        <div className="text-lg text-muted-foreground">
          <p>Inspired by Sant Shiromani Ravidas</p>
          <p>Global Skills Park, Bhopal, Madhya Pradesh</p>
          <p className="mt-4 font-semibold">Made with Love By Team CodeX ❤</p>
        </div>
      </div>

      {/* Problem Statement */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Problem Statement</h2>
        <Card className="mb-6">
          <CardContent className="p-8">
            <div className="grid md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-2xl font-semibold mb-4">Current Challenges</h3>
                <ul className="space-y-3 text-lg">
                  <li className="flex items-start space-x-2">
                    <span className="text-destructive">•</span>
                    <span>Limited access to books in educational institutions</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-destructive">•</span>
                    <span>High cost of purchasing books for students</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-destructive">•</span>
                    <span>Books remain unused after reading</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-destructive">•</span>
                    <span>Lack of community-driven book sharing platforms</span>
                  </li>
                  <li className="flex items-start space-x-2">
                    <span className="text-destructive">•</span>
                    <span>Declining reading culture among youth</span>
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-2xl font-semibold mb-4">Impact</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-lg font-medium">Educational Inequality</p>
                    <p className="text-muted-foreground">Students from different economic backgrounds have unequal access to learning resources</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-lg font-medium">Resource Wastage</p>
                    <p className="text-muted-foreground">Millions of books remain idle in personal collections</p>
                  </div>
                  <div className="p-4 bg-muted rounded-lg">
                    <p className="text-lg font-medium">Environmental Impact</p>
                    <p className="text-muted-foreground">Unnecessary production and waste of paper resources</p>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Solution Overview */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Our Solution</h2>
        <Card className="mb-6">
          <CardContent className="p-8">
            <div className="text-center mb-8">
              <h3 className="text-3xl font-semibold mb-4">Pustak: Community-Driven Book Sharing Platform</h3>
              <p className="text-xl text-muted-foreground">
                A modern web application that connects book owners with readers, creating a sustainable ecosystem for knowledge sharing
              </p>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mt-8">
              <div className="text-center p-6 bg-muted rounded-lg">
                <Users className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Community Driven</h4>
                <p className="text-muted-foreground">Connect book owners with readers in your local community</p>
              </div>
              <div className="text-center p-6 bg-muted rounded-lg">
                <Clock className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Flexible Rentals</h4>
                <p className="text-muted-foreground">Rent books for custom durations at affordable rates</p>
              </div>
              <div className="text-center p-6 bg-muted rounded-lg">
                <MessageCircle className="h-12 w-12 text-primary mx-auto mb-4" />
                <h4 className="text-xl font-semibold mb-2">Direct Communication</h4>
                <p className="text-muted-foreground">Built-in messaging system for seamless coordination</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Key Features */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Key Features</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BookOpen className="h-6 w-6" />
                <span>Book Management</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• List books for rental with detailed information</li>
                <li>• Upload book covers and descriptions</li>
                <li>• Set custom rental rates and duration limits</li>
                <li>• Track book availability and condition</li>
                <li>• Manage personal book collection</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Search className="h-6 w-6" />
                <span>Discovery & Search</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• Advanced search by title, author, genre</li>
                <li>• Filter by availability and location</li>
                <li>• Browse recently added books</li>
                <li>• Personalized recommendations</li>
                <li>• Category-wise book organization</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <MessageCircle className="h-6 w-6" />
                <span>Communication System</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• Direct messaging between users</li>
                <li>• Rental request notifications</li>
                <li>• Automated status updates</li>
                <li>• Discussion threads for books</li>
                <li>• Contact forms for support</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Shield className="h-6 w-6" />
                <span>Security & Authentication</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• Secure user authentication</li>
                <li>• Profile management system</li>
                <li>• Request approval workflow</li>
                <li>• User verification badges</li>
                <li>• Privacy protection measures</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Technical Architecture */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Technical Architecture</h2>
        
        <div className="grid md:grid-cols-2 gap-8 mb-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="h-6 w-6" />
                <span>Frontend Technologies</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">React 18</Badge>
                <Badge variant="secondary">TypeScript</Badge>
                <Badge variant="secondary">Vite</Badge>
                <Badge variant="secondary">Tailwind CSS</Badge>
                <Badge variant="secondary">Shadcn/ui</Badge>
                <Badge variant="secondary">React Router</Badge>
              </div>
              <p className="text-muted-foreground">
                Modern, responsive web application built with industry-standard technologies for optimal performance and user experience.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Database className="h-6 w-6" />
                <span>Backend & Database</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge variant="secondary">Supabase</Badge>
                <Badge variant="secondary">PostgreSQL</Badge>
                <Badge variant="secondary">Row Level Security</Badge>
                <Badge variant="secondary">Real-time Updates</Badge>
                <Badge variant="secondary">Authentication</Badge>
              </div>
              <p className="text-muted-foreground">
                Scalable backend infrastructure with real-time capabilities and robust security measures.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Database Schema</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Core Tables</h4>
                <ul className="space-y-1 text-sm">
                  <li><code className="bg-muted px-2 py-1 rounded">books</code> - System book catalog</li>
                  <li><code className="bg-muted px-2 py-1 rounded">listed_books</code> - User-owned books for rent</li>
                  <li><code className="bg-muted px-2 py-1 rounded">profiles</code> - User profile information</li>
                  <li><code className="bg-muted px-2 py-1 rounded">rental_requests</code> - Rental applications</li>
                  <li><code className="bg-muted px-2 py-1 rounded">rentals</code> - Active and completed rentals</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Key Features</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Relational data integrity</li>
                  <li>• Row-level security policies</li>
                  <li>• Automated timestamp tracking</li>
                  <li>• Foreign key relationships</li>
                  <li>• Scalable UUID primary keys</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* App Screenshots/Features Showcase */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Application Showcase</h2>
        
        <div className="grid gap-8">
          <Card>
            <CardHeader>
              <CardTitle>User Dashboard</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 gap-4">
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">My Books</h4>
                  <p className="text-sm text-muted-foreground">Manage your book collection and rental settings</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Rental Requests</h4>
                  <p className="text-sm text-muted-foreground">View and manage incoming rental requests</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold mb-2">Messages</h4>
                  <p className="text-sm text-muted-foreground">Communicate with other users seamlessly</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Book Discovery</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <h4 className="font-semibold mb-3">Browse Features</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Recently added books showcase</li>
                    <li>• Advanced search and filtering</li>
                    <li>• Genre-based categorization</li>
                    <li>• Book condition indicators</li>
                    <li>• Rental price transparency</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-3">User Experience</h4>
                  <ul className="space-y-2 text-sm">
                    <li>• Responsive design for all devices</li>
                    <li>• Intuitive navigation</li>
                    <li>• Fast loading times</li>
                    <li>• Accessible interface</li>
                    <li>• Clean, modern aesthetics</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Installation Guide */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Installation Guide</h2>
        
        <Card className="mb-6">
          <CardHeader>
            <CardTitle>Prerequisites</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h4 className="font-semibold mb-3">Required Software</h4>
                <ul className="space-y-2">
                  <li>• Node.js (v16 or higher)</li>
                  <li>• npm or yarn package manager</li>
                  <li>• Git for version control</li>
                  <li>• Modern web browser</li>
                </ul>
              </div>
              <div>
                <h4 className="font-semibold mb-3">Recommended Tools</h4>
                <ul className="space-y-2">
                  <li>• Visual Studio Code</li>
                  <li>• GitHub Desktop</li>
                  <li>• Chrome DevTools</li>
                  <li>• Postman for API testing</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Setup Instructions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-6">
              <div>
                <h4 className="font-semibold mb-3">1. Clone Repository</h4>
                <code className="block bg-muted p-3 rounded text-sm">
                  git clone https://github.com/moin-0887/pustak.git<br/>
                  cd pustak
                </code>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">2. Install Dependencies</h4>
                <code className="block bg-muted p-3 rounded text-sm">
                  npm install
                </code>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">3. Start Development Server</h4>
                <code className="block bg-muted p-3 rounded text-sm">
                  npm run dev
                </code>
              </div>
              
              <div>
                <h4 className="font-semibold mb-3">4. Access Application</h4>
                <p className="text-muted-foreground">
                  Open your browser and navigate to <code className="bg-muted px-2 py-1 rounded">http://localhost:5173</code>
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Deployment Options */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Deployment & Access</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-6 w-6" />
                <span>Live Application</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold">Production URL</h4>
                  <code className="block bg-muted p-2 rounded text-sm mt-1">
                    https://pustak.lovable.app
                  </code>
                </div>
                <div>
                  <h4 className="font-semibold">Features</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Fully functional web application</li>
                    <li>• Real-time database connectivity</li>
                    <li>• Responsive design for all devices</li>
                    <li>• Secure authentication system</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Code className="h-6 w-6" />
                <span>Development Options</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold">Local Development</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Clone and run locally</li>
                    <li>• Hot reload for development</li>
                    <li>• Full debugging capabilities</li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold">GitHub Codespaces</h4>
                  <ul className="space-y-1 text-sm">
                    <li>• Cloud-based development</li>
                    <li>• Pre-configured environment</li>
                    <li>• Collaborative editing</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Future Roadmap */}
      <div className="mb-16 page-break-after">
        <h2 className="text-4xl font-bold mb-8 text-primary">Future Roadmap</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          <Card>
            <CardHeader>
              <CardTitle>Phase 1: Core Enhancements</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• Mobile application development</li>
                <li>• Advanced recommendation engine</li>
                <li>• Book review and rating system</li>
                <li>• Geolocation-based search</li>
                <li>• Push notifications</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Phase 2: Community Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• Book clubs and reading groups</li>
                <li>• Community forums and discussions</li>
                <li>• Achievement badges and gamification</li>
                <li>• Book swap events organization</li>
                <li>• Social media integration</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Phase 3: Advanced Features</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• AI-powered book recommendations</li>
                <li>• Integrated payment gateway</li>
                <li>• Multi-language support</li>
                <li>• Analytics dashboard for users</li>
                <li>• API for third-party integrations</li>
              </ul>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Phase 4: Scale & Impact</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                <li>• Partnership with educational institutions</li>
                <li>• Integration with library systems</li>
                <li>• Sustainability metrics tracking</li>
                <li>• International expansion</li>
                <li>• Impact measurement tools</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Conclusion */}
      <div className="mb-16">
        <h2 className="text-4xl font-bold mb-8 text-primary">Conclusion</h2>
        
        <Card>
          <CardContent className="p-8">
            <div className="text-center space-y-6">
              <h3 className="text-2xl font-semibold">Transforming Reading Culture Through Technology</h3>
              
              <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                Pustak represents more than just a book-sharing platform—it's a movement towards sustainable knowledge sharing, 
                community building, and making education accessible to all. By leveraging modern technology, we're creating 
                bridges between book owners and readers, fostering a culture of sharing and learning.
              </p>
              
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">Sustainable</h4>
                  <p className="text-sm text-muted-foreground">Reducing waste through book sharing and reuse</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">Accessible</h4>
                  <p className="text-sm text-muted-foreground">Making books affordable for all economic backgrounds</p>
                </div>
                <div className="p-4 bg-muted rounded-lg">
                  <h4 className="font-semibold text-lg mb-2">Community-Driven</h4>
                  <p className="text-sm text-muted-foreground">Building connections through shared love of reading</p>
                </div>
              </div>
              
              <div className="mt-8 p-6 bg-primary/10 rounded-lg">
                <p className="text-lg font-medium text-primary">
                  "Every book shared is a step towards a more educated and connected society."
                </p>
                <p className="text-sm text-muted-foreground mt-2">- Team CodeX</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Contact Information */}
      <div className="text-center space-y-4">
        <div className="flex items-center justify-center space-x-4">
          <BookOpen className="h-8 w-8 text-primary" />
          <h2 className="text-2xl font-bold">Pustak</h2>
        </div>
        <p className="text-muted-foreground">
          For more information, visit our live application at{' '}
          <a href="https://pustak.lovable.app" className="text-primary hover:underline">
            pustak.lovable.app
          </a>
        </p>
        <p className="text-sm text-muted-foreground">
          Inspired by Sant Shiromani Ravidas, Global Skills Park, Bhopal, Madhya Pradesh
        </p>
      </div>
    </div>
  );
};

export default Presentation;