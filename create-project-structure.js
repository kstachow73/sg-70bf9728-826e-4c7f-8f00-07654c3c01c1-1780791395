#!/usr/bin/env node

/**
 * Project Structure Creator for Windows
 * Creates the complete folder and file structure for A Healthier You Counseling Center
 * 
 * Usage: node create-project-structure.js [project-name]
 * Example: node create-project-structure.js "my-therapy-website"
 * 
 * This will create all folders and placeholder files in Windows Explorer
 */

const fs = require('fs');
const path = require('path');

// Configuration
const CONFIG = {
  projectName: process.argv[2] || "a-healthier-you-counseling",
  createPlaceholderFiles: true,
  verbose: true
};

// Project structure definition
const PROJECT_STRUCTURE = {
  // Root level files
  files: [
    '.gitignore',
    'components.json',
    'CONTRIBUTING.md',
    'DEPLOYMENT.md',
    'ecosystem.config.js',
    'GITHUB_EXPORT_COMPLETE_GUIDE.md',
    'GITHUB_EXPORT_GUIDE.md',
    'LICENSE',
    'MANUAL_EXPORT_STEP_BY_STEP.md',
    'next.config.mjs',
    'next-env.d.ts',
    'package.json',
    'package-lock.json',
    'postcss.config.mjs',
    'README.md',
    'tailwind.config.ts',
    'tsconfig.json',
    'vercel.json'
  ],
  
  // Folder structure
  folders: {
    'docs': {
      files: ['google-search-console-setup.md', 'supabase-setup.sql']
    },
    
    'logs': {
      files: ['err.log', 'out.log']
    },
    
    'public': {
      files: ['manifest.json'],
      folders: {
        'images': {
          folders: {
            'logos': {
              files: ['monarch-logo.svg', 'psychology-today-logo.svg', 'therapyden-logo.svg']
            }
          }
        }
      }
    },
    
    'src': {
      files: ['middleware.ts'],
      folders: {
        'chatbot': {
          folders: {
            'handlers': {
              files: ['SchedulingHandler.ts'],
              folders: {
                'types': {
                  files: ['ActionProviderTypes.ts']
                },
                'widgets': {
                  files: ['SchedulingOptions.tsx']
                }
              }
            }
          }
        },
        
        'components': {
          files: [
            'AsyncBoundary.tsx',
            'ClientOnly.tsx', 
            'ClientOnlyWithFallback.tsx',
            'ErrorBoundary.tsx',
            'ErrorBoundaryWrapper.tsx'
          ],
          folders: {
            'accessibility': {
              files: [
                'AccessibilityMenu.tsx',
                'AccessibilityProvider.tsx',
                'AccessibilityUtils.tsx',
                'AccessibleIcon.tsx',
                'ARIALiveRegions.tsx',
                'EnhancedAccessibility.tsx',
                'ScreenReaderAnnouncement.tsx',
                'SkipToContent.tsx'
              ]
            },
            
            'advanced': {
              files: ['AdvancedFeatureShowcase.tsx']
            },
            
            'analytics': {
              files: ['Analytics.tsx', 'AnalyticsProvider.tsx']
            },
            
            'animations': {
              files: [
                'CardMicrointeractions.tsx',
                'CustomCursor.tsx',
                'GSAPSectionAnimations.tsx',
                'HeroTextReveal.tsx',
                'PageTransitions.tsx',
                'ScrollParallax.tsx'
              ]
            },
            
            'assessments': {
              files: [
                'AssessmentQuestion.tsx',
                'AssessmentResults.tsx',
                'MoodAssessmentTool.tsx',
                'QuickAssessment.tsx'
              ]
            },
            
            'blog': {
              files: [
                'BlogCard.tsx',
                'BlogCategoryLinks.tsx',
                'BlogFilter.tsx',
                'BlogImage.tsx',
                'BlogPost.tsx'
              ]
            },
            
            'chatbot': {
              files: [
                'ActionProvider.ts',
                'BotAvatar.tsx',
                'Chatbot.tsx',
                'config.tsx',
                'MessageParser.ts'
              ],
              folders: {
                'handlers': {
                  files: [
                    'ConcernHandler.ts',
                    'ContactHandler.ts',
                    'CrisisHandler.ts',
                    'FAQHandler.ts',
                    'FollowupHandler.ts',
                    'GeneralHandler.ts',
                    'GreetingHandler.ts',
                    'InsuranceHandler.ts',
                    'LocationHandler.ts',
                    'MentalHealthHandler.ts',
                    'PrivacyHandler.ts',
                    'SchedulingHandler.ts',
                    'ServicesHandler.ts',
                    'TelehealthHandler.ts',
                    'TherapistHandler.ts'
                  ]
                },
                'types': {
                  files: ['ActionProviderTypes.ts']
                },
                'widgets': {
                  files: [
                    'ChatExport.tsx',
                    'CommonFAQs.tsx',
                    'ContactForm.tsx',
                    'CrisisResources.tsx',
                    'HIPAADisclaimer.tsx',
                    'InsuranceVerification.tsx',
                    'PrivacyNotice.tsx',
                    'QuickReplyOptions.tsx',
                    'ResourceLinks.tsx',
                    'SchedulingOptions.tsx'
                  ]
                }
              }
            },
            
            'contact': {
              files: ['SimplePracticeContactWidget.tsx']
            },
            
            'forms': {
              files: ['ClientIntakeForm.tsx', 'SecureFormHandler.tsx']
            },
            
            'home': {
              files: [
                'About.tsx',
                'AssessmentSection.tsx',
                'BlogPreview.tsx',
                'ClientJourney.tsx',
                'Contact.tsx',
                'FAQ.tsx',
                'Hero.tsx',
                'InsuranceSection.tsx',
                'NewsletterSection.tsx',
                'PersonalizedResourcesSection.tsx',
                'ResourcesPreview.tsx',
                'Services.tsx',
                'TestimonialSection.tsx',
                'Testimonials.tsx',
                'TherapistBio.tsx',
                'TrustBadges.tsx',
                'VideoIntroduction.tsx'
              ]
            },
            
            'interactive': {
              files: [
                'AdvancedChatInterface.tsx',
                'BeforeAfterSlider.tsx',
                'ClientIntakeSystem.tsx',
                'FeeEstimatorTool.tsx',
                'LiveChatSystem.tsx',
                'PatientJourneyVisualization.tsx',
                'ProgressTracker.tsx',
                'SelfAssessmentTools.tsx',
                'TherapyProgressVisualizer.tsx'
              ]
            },
            
            'layout': {
              files: [
                'AnnouncementBanner.tsx',
                'Footer.tsx',
                'Header.tsx',
                'Layout.tsx',
                'Logo.tsx'
              ]
            },
            
            'scheduling': {
              files: [
                'AppointmentWidget.tsx',
                'AppointmentWidgetScript.tsx',
                'AvailabilityCalendar.tsx',
                'CalendlyEmbed.tsx',
                'EnhancedAppointmentForm.tsx',
                'EnhancedAppointmentWidget.tsx',
                'SimplePracticeAppointmentWidget.tsx'
              ]
            },
            
            'seo': {
              files: [
                'AdvancedSEOOptimizer.tsx',
                'BreadcrumbSchema.tsx',
                'DynamicMetaTags.tsx',
                'DynamicSitemap.tsx',
                'EnhancedSchemaMarkup.tsx',
                'EnhancedSEO.tsx',
                'GeolocationCTACustomizer.tsx',
                'GoogleSearchConsoleVerification.tsx',
                'ImageSEOOptimizer.tsx',
                'LocalSEOCitations.tsx',
                'MetaTags.tsx',
                'ReviewSchema.tsx',
                'SchemaMarkup.tsx',
                'SiteMapGenerator.tsx',
                'TopicalAuthorityCluster.tsx',
                'VoiceSearchOptimizer.tsx',
                'ZipCodeChecker.tsx'
              ]
            },
            
            'testimonials': {
              files: [
                'ClientTestimonials.tsx',
                'PublicTestimonialForm.tsx',
                'TestimonialCarousel.tsx',
                'TestimonialJourney.tsx',
                'TestimonialManager.tsx',
                'VideoTestimonial.tsx',
                'VideoTestimonialGrid.tsx',
                'VideoTestimonialSection.tsx'
              ]
            },
            
            'ui': {
              files: [
                'accordion.tsx',
                'alert.tsx',
                'alert-dialog.tsx',
                'aspect-ratio.tsx',
                'avatar.tsx',
                'badge.tsx',
                'breadcrumb.tsx',
                'button.tsx',
                'calendar.tsx',
                'card.tsx',
                'carousel.tsx',
                'chart.tsx',
                'checkbox.tsx',
                'collapsible.tsx',
                'command.tsx',
                'context-menu.tsx',
                'dialog.tsx',
                'drawer.tsx',
                'dropdown-menu.tsx',
                'form.tsx',
                'form-validation.tsx',
                'hover-card.tsx',
                'input.tsx',
                'input-otp.tsx',
                'label.tsx',
                'menubar.tsx',
                'navigation-menu.tsx',
                'pagination.tsx',
                'popover.tsx',
                'progress.tsx',
                'radio-group.tsx',
                'resizable.tsx',
                'scroll-area.tsx',
                'select.tsx',
                'separator.tsx',
                'sheet.tsx',
                'sidebar.tsx',
                'skeleton.tsx',
                'slider.tsx',
                'sonner.tsx',
                'switch.tsx',
                'table.tsx',
                'tabs.tsx',
                'textarea.tsx',
                'toast.tsx',
                'toaster.tsx',
                'toggle.tsx',
                'toggle-group.tsx',
                'tooltip.tsx'
              ]
            }
          }
        },
        
        'config': {
          files: ['siteConfig.ts', 'therapistInfo.ts']
        },
        
        'data': {
          files: ['blogPosts.ts']
        },
        
        'hooks': {
          files: [
            'use-mobile.tsx',
            'use-toast.ts',
            'useImageLoading.tsx',
            'useLocalStorage.tsx',
            'useOptimizedPerformance.tsx',
            'useTherapistInfo.tsx'
          ]
        },
        
        'integrations': {
          folders: {
            'supabase': {
              files: ['client.ts', 'types.ts']
            }
          }
        },
        
        'lib': {
          files: [
            'accessibility.ts',
            'analytics.ts',
            'codeOptimizer.ts',
            'rateLimit.ts',
            'supabase.ts',
            'utils.ts',
            'validation.ts'
          ]
        },
        
        'pages': {
          files: [
            '404.tsx',
            '_app.tsx',
            '_document.tsx',
            'about.tsx',
            'appointment.tsx',
            'blog.tsx',
            'client-intake.tsx',
            'client-portal.tsx',
            'contact.tsx',
            'credentials.tsx',
            'faq.tsx',
            'index.tsx',
            'insurance-fees.tsx',
            'insurance-verification.tsx',
            'mental-health-assessments.tsx',
            'mood-assessment.tsx',
            'new-clients.tsx',
            'patient-portal.tsx',
            'photo-integration.tsx',
            'privacy-policy.tsx',
            'progress-tracker.tsx',
            'resources.tsx',
            'reviews.tsx',
            'robots.txt.tsx',
            'services.tsx',
            'sitemap.xml.tsx',
            'social-connect.tsx',
            'telehealth.tsx',
            'terms-of-service.tsx',
            'testimonials.tsx',
            'therapy-approaches.tsx',
            'video-creator.tsx',
            'wellness-dashboard.tsx'
          ],
          folders: {
            'api': {
              files: ['hello.ts', 'intake.ts', 'testimonials.ts', 'validate-sp-url.ts'],
              folders: {
                'simplepractice': {
                  files: ['availability.ts']
                }
              }
            },
            'blog': {
              files: ['[slug].tsx'],
              folders: {
                'category': {
                  files: ['[category].tsx']
                },
                'tag': {
                  files: ['[tag].tsx']
                }
              }
            },
            'resources': {
              files: [
                'anxiety-toolkit.tsx',
                'depression-recovery.tsx',
                'michigan.tsx',
                'self-care.tsx'
              ]
            },
            'services': {
              files: [
                'couples-therapy.tsx',
                'depression-anxiety.tsx',
                'transgender-care.tsx'
              ]
            },
            'testimonials': {
              files: ['admin.tsx']
            },
            'tools': {
              files: ['insurance-verification.tsx', 'resource-creator.tsx']
            }
          }
        },
        
        'services': {
          files: [
            'appointmentService.ts',
            'contactService.ts',
            'newsletterService.ts',
            'testimonialService.ts'
          ]
        },
        
        'styles': {
          files: ['globals.css', 'light-sage.css', 'unified-theme.css']
        },
        
        'types': {
          files: ['chatbot.ts', 'schema.ts']
        },
        
        'utils': {
          files: [
            'advancedOptimizations.ts',
            'clientUtils.ts',
            'codeSplitting.ts',
            'dateUtils.ts',
            'performanceMetrics.ts',
            'performanceOptimizer.ts',
            'performanceUtils.ts',
            'ssrSafetyGuard.ts',
            'ssrSafetyWatchdog.ts',
            'therapistValidation.ts'
          ]
        }
      }
    },
    
    'static-html-pages': {
      files: [
        'contact.html',
        'insurance-fees.html',
        'mental-health-assessments.html',
        'privacy-policy.html',
        'resources-michigan.html',
        'services-depression-anxiety.html',
        'services-transgender-care.html',
        'therapy-approaches.html'
      ]
    }
  }
};

class ProjectStructureCreator {
  constructor() {
    this.createdFolders = 0;
    this.createdFiles = 0;
    this.projectRoot = '';
  }

  /**
   * Create a directory if it doesn't exist
   */
  createDirectory(dirPath) {
    if (!fs.existsSync(dirPath)) {
      fs.mkdirSync(dirPath, { recursive: true });
      this.createdFolders++;
      if (CONFIG.verbose) {
        console.log(`📁 Created folder: ${dirPath}`);
      }
    }
  }

  /**
   * Create a placeholder file
   */
  createFile(filePath, content = '') {
    if (!fs.existsSync(filePath)) {
      // Create placeholder content based on file extension
      const ext = path.extname(filePath);
      let fileContent = content;
      
      if (!content) {
        switch (ext) {
          case '.tsx':
          case '.ts':
            fileContent = this.getTypeScriptPlaceholder(path.basename(filePath, ext));
            break;
          case '.css':
            fileContent = this.getCSSPlaceholder();
            break;
          case '.json':
            fileContent = this.getJSONPlaceholder();
            break;
          case '.md':
            fileContent = this.getMarkdownPlaceholder(path.basename(filePath, ext));
            break;
          case '.html':
            fileContent = this.getHTMLPlaceholder();
            break;
          default:
            fileContent = `// ${path.basename(filePath)} - Placeholder file\n// Created by Project Structure Creator\n`;
        }
      }
      
      fs.writeFileSync(filePath, fileContent, 'utf8');
      this.createdFiles++;
      if (CONFIG.verbose) {
        console.log(`📄 Created file: ${filePath}`);
      }
    }
  }

  /**
   * Generate TypeScript/React placeholder content
   */
  getTypeScriptPlaceholder(fileName) {
    if (fileName.includes('Component') || fileName[0] === fileName[0].toUpperCase()) {
      return `import React from 'react';

interface ${fileName}Props {
  // Add props here
}

export default function ${fileName}({ }: ${fileName}Props) {
  return (
    <div>
      <h1>${fileName} Component</h1>
      <p>This is a placeholder component. Add your implementation here.</p>
    </div>
  );
}
`;
    } else {
      return `// ${fileName} - Service/Utility file
// Add your implementation here

export default {};
`;
    }
  }

  /**
   * Generate CSS placeholder content
   */
  getCSSPlaceholder() {
    return `/* Stylesheet - Add your styles here */

:root {
  /* CSS Variables */
}

/* Base styles */
body {
  /* Add base styles */
}
`;
  }

  /**
   * Generate JSON placeholder content
   */
  getJSONPlaceholder() {
    return `{
  "name": "placeholder",
  "description": "Placeholder JSON file"
}
`;
  }

  /**
   * Generate Markdown placeholder content
   */
  getMarkdownPlaceholder(fileName) {
    return `# ${fileName}

This is a placeholder markdown file.

## Getting Started

Add your content here.
`;
  }

  /**
   * Generate HTML placeholder content
   */
  getHTMLPlaceholder() {
    return `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Placeholder Page</title>
</head>
<body>
    <h1>Placeholder HTML Page</h1>
    <p>Add your content here.</p>
</body>
</html>
`;
  }

  /**
   * Recursively create folder structure
   */
  createStructure(structure, basePath) {
    // Create files in current directory
    if (structure.files) {
      structure.files.forEach(fileName => {
        const filePath = path.join(basePath, fileName);
        if (CONFIG.createPlaceholderFiles) {
          this.createFile(filePath);
        }
      });
    }

    // Create subdirectories and their contents
    if (structure.folders) {
      Object.keys(structure.folders).forEach(folderName => {
        const folderPath = path.join(basePath, folderName);
        this.createDirectory(folderPath);
        this.createStructure(structure.folders[folderName], folderPath);
      });
    }
  }

  /**
   * Create the complete project structure
   */
  createProject() {
    console.log('🚀 Creating project structure...');
    console.log(`📁 Project name: ${CONFIG.projectName}`);
    
    // Create project root directory
    this.projectRoot = path.resolve(CONFIG.projectName);
    this.createDirectory(this.projectRoot);
    
    // Create root level files
    PROJECT_STRUCTURE.files.forEach(fileName => {
      const filePath = path.join(this.projectRoot, fileName);
      if (CONFIG.createPlaceholderFiles) {
        this.createFile(filePath);
      }
    });
    
    // Create folder structure
    this.createStructure(PROJECT_STRUCTURE, this.projectRoot);
    
    console.log('\n✅ Project structure created successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - Created ${this.createdFolders} folders`);
    console.log(`   - Created ${this.createdFiles} files`);
    console.log(`   - Project location: ${this.projectRoot}`);
    console.log('\n🎉 You can now open the project folder in Windows Explorer!');
    console.log(`📂 Location: ${this.projectRoot}`);
  }
}

// Main execution
function main() {
  console.log('🏗️  A Healthier You Counseling Center - Project Structure Creator');
  console.log('================================================================\n');
  
  const creator = new ProjectStructureCreator();
  creator.createProject();
  
  console.log('\n📋 Next Steps:');
  console.log('1. Open the project folder in your code editor');
  console.log('2. Install dependencies: npm install');
  console.log('3. Start developing your therapy website!');
}

// Run the script
if (require.main === module) {
  main();
}

module.exports = ProjectStructureCreator;