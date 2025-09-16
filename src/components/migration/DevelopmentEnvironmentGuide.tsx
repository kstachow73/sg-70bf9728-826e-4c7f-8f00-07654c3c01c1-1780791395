import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CopyToClipboardButton } from './shared/CopyToClipboardButton';

const SITE_NAME = "AHYCC";

const DevelopmentEnvironmentGuide = () => {
  return (
    <Card className="w-full max-w-6xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center">
            <Code className="w-4 h-4 text-indigo-600" />
          </div>
          <span>Development Environment Guide</span>
          <Badge variant="secondary">DevOps Ready</Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="text-center">
          <Button 
            onClick={generateConfig}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? "Generating Dev Environment..." : "Generate Development Environment Setup"}
          </Button>
        </div>

        {devConfig && (
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-green-600">
              <CheckCircle className="w-5 h-5" />
              <span className="font-medium">Development environment configuration generated successfully!</span>
            </div>

            <Tabs defaultValue="docker" className="w-full">
              <TabsList className="grid w-full grid-cols-5">
                <TabsTrigger value="docker">Docker</TabsTrigger>
                <TabsTrigger value="local">Local Setup</TabsTrigger>
                <TabsTrigger value="vscode">VS Code</TabsTrigger>
                <TabsTrigger value="git">Git Workflow</TabsTrigger>
                <TabsTrigger value="testing">Testing</TabsTrigger>
              </TabsList>

              <TabsContent value="docker" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Docker Development Environment</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.dockerSetup, 'docker')}
                      >
                        {copiedStates.docker ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.dockerSetup, 'docker-compose.yml')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.dockerSetup}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="local" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Local Development Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.localSetup, 'local')}
                      >
                        {copiedStates.local ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.localSetup, 'local-setup.sh')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.localSetup}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="vscode" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">VS Code Configuration</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.vscodeConfig, 'vscode')}
                      >
                        {copiedStates.vscode ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.vscodeConfig, 'vscode-settings.json')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.vscodeConfig}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="git" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Git Workflow Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.gitWorkflow, 'git')}
                      >
                        {copiedStates.git ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.gitWorkflow, 'git-setup.sh')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.gitWorkflow}</code>
                  </pre>
                </div>
              </TabsContent>

              <TabsContent value="testing" className="space-y-4">
                <div className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium">Testing Framework Setup</h4>
                    <div className="flex space-x-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => copyToClipboard(devConfig.testingSetup, 'testing')}
                      >
                        {copiedStates.testing ? <CheckCircle className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => downloadFile(devConfig.testingSetup, 'testing-setup.php')}
                      >
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <pre className="text-sm bg-white p-3 rounded border overflow-x-auto max-h-96">
                    <code>{devConfig.testingSetup}</code>
                  </pre>
                </div>
              </TabsContent>
            </Tabs>

            <div className="bg-indigo-50 p-4 rounded-lg border border-indigo-200">
              <div className="flex items-start space-x-3">
                <Terminal className="w-5 h-5 text-indigo-600 mt-0.5" />
                <div className="text-sm text-indigo-800">
                  <h4 className="font-medium mb-2">WordPress Development Environment for A Healthier You Counseling</h4>
                  <p className="mb-3">
                    This development environment is specifically configured for the WordPress transition of A Healthier You Counseling Center. 
                    It maintains all therapy practice requirements while providing enhanced development capabilities.
                  </p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h5 className="font-medium mb-1">Setup Steps:</h5>
                      <ol className="list-decimal list-inside space-y-1">
                        <li>Choose Docker or Local setup</li>
                        <li>Install WordPress development tools</li>
                        <li>Configure therapy practice theme</li>
                        <li>Set up testing frameworks</li>
                        <li>Deploy to staging environment</li>
                      </ol>
                    </div>
                    <div>
                      <h5 className="font-medium mb-1">WordPress Transition Goals:</h5>
                      <ul className="list-disc list-inside space-y-1">
                        <li>Preserve all Next.js functionality</li>
                        <li>Enhance content management</li>
                        <li>Maintain therapy practice branding</li>
                        <li>Ensure HIPAA compliance readiness</li>
                        <li>Optimize for Grand Blanc, MI SEO</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}