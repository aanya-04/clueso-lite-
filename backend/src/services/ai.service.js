/**
 * Mock AI service for generating transcript, summary, and steps
 * In production, this would integrate with real AI services like:
 * - OpenAI Whisper for transcription
 * - GPT-4 for summary and steps extraction
 */

const processVideo = async (filename) => {
  // Simulate AI processing delay
  await new Promise(resolve => setTimeout(resolve, 2000));

  // Generate mock transcript
  const transcript = generateMockTranscript();
  
  // Generate mock summary
  const summary = generateMockSummary();
  
  // Generate mock steps
  const steps = generateMockSteps();

  return {
    transcript,
    summary,
    steps
  };
};

const generateMockTranscript = () => {
  return `Hello and welcome to this tutorial. Today we're going to walk through the process of setting up a new project from scratch.

First, let's start by opening our development environment. You'll want to make sure you have all the necessary tools installed before we begin.

Next, we'll initialize our project using the command line. This will create all the basic files and folders we need to get started.

Once that's done, we'll configure our settings and customize them according to our specific requirements.

After the configuration is complete, we can start building out the main functionality. We'll take this step by step to make sure everything is working correctly.

Finally, we'll test our implementation to ensure everything is functioning as expected. If there are any issues, we'll debug them together.

That wraps up our tutorial for today. Thank you for watching, and I hope you found this helpful!`;
};

const generateMockSummary = () => {
  return `This tutorial demonstrates how to set up a new development project from scratch. The video covers the complete workflow including environment setup, project initialization, configuration, implementation, and testing. The presenter provides a step-by-step walkthrough suitable for beginners, ensuring all necessary tools are installed and properly configured before proceeding with the main development tasks.`;
};

const generateMockSteps = () => {
  return [
    'Open the development environment and verify all necessary tools are installed',
    'Initialize the project using command line tools to create the basic file structure',
    'Configure project settings according to specific requirements',
    'Build out the main functionality step by step',
    'Test the implementation thoroughly and debug any issues',
    'Review the completed project and verify all features are working correctly'
  ];
};

module.exports = {
  processVideo
};
