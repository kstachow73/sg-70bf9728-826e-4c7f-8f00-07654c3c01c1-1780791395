
/**
 * @jest-environment jsdom
 */
import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import QuickAssessment from '@/components/assessments/QuickAssessment';
import { announce } from '@/lib/accessibility';

// Mock the accessibility announce function
jest.mock('@/lib/accessibility', () => ({
  announce: jest.fn(),
  keyboardNavigation: {
    trapFocus: jest.fn(),
    arrowKeyNavigation: jest.fn()
  },
  calculateContrastRatio: jest.fn(),
  visuallyHidden: jest.fn()
}));

// Mock window.open for testing the consultation button
const mockOpen = jest.fn();
Object.defineProperty(window, 'open', {
  writable: true,
  value: mockOpen
});

describe('QuickAssessment', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('renders the initial question correctly', () => {
    render(<QuickAssessment />);
    
    expect(screen.getByText('Mental Health Check-In')).toBeInTheDocument();
    expect(screen.getByText(/Over the past two weeks, how often have you felt down/)).toBeInTheDocument();
    expect(screen.getByText('Question 1 of 7')).toBeInTheDocument();
  });

  it('progresses to the next question when an option is selected', async () => {
    render(<QuickAssessment />);
    
    // Select an option for the first question
    fireEvent.click(screen.getByLabelText('Several days'));
    
    // Should show the second question
    await waitFor(() => {
      expect(screen.getByText(/Over the past two weeks, how often have you had little interest/)).toBeInTheDocument();
      expect(screen.getByText('Question 2 of 7')).toBeInTheDocument();
    });
    
    // Should announce the new question for screen readers
    expect(announce).toHaveBeenCalledWith(expect.stringContaining('Question 2 of 7'), expect.anything());
  });

  it('allows going back to previous questions', async () => {
    render(<QuickAssessment />);
    
    // Answer the first question
    fireEvent.click(screen.getByLabelText('Several days'));
    
    // Now on question 2, go back to question 1
    await waitFor(() => {
      expect(screen.getByText(/Over the past two weeks, how often have you had little interest/)).toBeInTheDocument();
    });
    
    fireEvent.click(screen.getByText('Previous'));
    
    // Should be back at question 1
    expect(screen.getByText(/Over the past two weeks, how often have you felt down/)).toBeInTheDocument();
    expect(screen.getByText('Question 1 of 7')).toBeInTheDocument();
  });

  it('shows results after answering all questions', async () => {
    render(<QuickAssessment />);
    
    // Answer all questions with "Not at all" (score 0)
    for (let i = 0; i < 7; i++) {
      fireEvent.click(screen.getByLabelText('Not at all'));
      
      if (i < 6) {
        await waitFor(() => {
          expect(screen.getByText(`Question ${i + 2} of 7`)).toBeInTheDocument();
        });
      }
    }
    
    // Should show results
    await waitFor(() => {
      expect(screen.getByText('Minimal Symptoms')).toBeInTheDocument();
      expect(screen.getByText(/Your responses suggest minimal symptoms/)).toBeInTheDocument();
    });
    
    // Should announce results for screen readers
    expect(announce).toHaveBeenCalledWith(expect.stringContaining('Assessment complete'), expect.anything());
  });

  it('calculates the correct score and category', async () => {
    render(<QuickAssessment />);
    
    // Answer all questions with "More than half the days" (score 2 each, total 14)
    for (let i = 0; i < 7; i++) {
      fireEvent.click(screen.getByLabelText('More than half the days'));
      
      if (i < 6) {
        await waitFor(() => {
          expect(screen.getByText(`Question ${i + 2} of 7`)).toBeInTheDocument();
        });
      }
    }
    
    // Should show "Moderate Symptoms" category (score range 11-15)
    await waitFor(() => {
      expect(screen.getByText('Moderate Symptoms')).toBeInTheDocument();
      expect(screen.getByText(/would likely benefit from professional support/)).toBeInTheDocument();
    });
  });

  it('shows Michigan-specific note when winter affects mood', async () => {
    render(<QuickAssessment />);
    
    // Answer first 6 questions with "Not at all"
    for (let i = 0; i < 6; i++) {
      fireEvent.click(screen.getByLabelText('Not at all'));
      
      await waitFor(() => {
        expect(screen.getByText(`Question ${i + 2} of 7`)).toBeInTheDocument();
      });
    }
    
    // Answer Michigan winter question with "Significant change"
    fireEvent.click(screen.getByLabelText('Significant change'));
    
    // Should show Michigan Winter Blues Note
    await waitFor(() => {
      expect(screen.getByText('Michigan Winter Blues Note')).toBeInTheDocument();
      expect(screen.getByText(/Seasonal Affective Disorder/)).toBeInTheDocument();
    });
  });

  it('allows retaking the assessment', async () => {
    render(<QuickAssessment />);
    
    // Answer all questions with "Not at all"
    for (let i = 0; i < 7; i++) {
      fireEvent.click(screen.getByLabelText('Not at all'));
      
      if (i < 6) {
        await waitFor(() => {
          expect(screen.getByText(`Question ${i + 2} of 7`)).toBeInTheDocument();
        });
      }
    }
    
    // Should show results
    await waitFor(() => {
      expect(screen.getByText('Minimal Symptoms')).toBeInTheDocument();
    });
    
    // Click "Take Assessment Again"
    fireEvent.click(screen.getByText('Take Assessment Again'));
    
    // Should be back at question 1
    expect(screen.getByText(/Over the past two weeks, how often have you felt down/)).toBeInTheDocument();
    expect(screen.getByText('Question 1 of 7')).toBeInTheDocument();
    
    // Should announce reset for screen readers
    expect(announce).toHaveBeenCalledWith('Assessment reset. Starting over with question 1.');
  });

  it('opens scheduling link when consultation button is clicked', async () => {
    render(<QuickAssessment />);
    
    // Answer all questions with "Not at all"
    for (let i = 0; i < 7; i++) {
      fireEvent.click(screen.getByLabelText('Not at all'));
      
      if (i < 6) {
        await waitFor(() => {
          expect(screen.getByText(`Question ${i + 2} of 7`)).toBeInTheDocument();
        });
      }
    }
    
    // Should show results
    await waitFor(() => {
      expect(screen.getByText('Minimal Symptoms')).toBeInTheDocument();
    });
    
    // Click "Schedule a Consultation"
    fireEvent.click(screen.getByText('Schedule a Consultation'));
    
    // Should open scheduling link
    expect(mockOpen).toHaveBeenCalledWith(
      'https://portal.monarchtherapy.com/',
      '_blank',
      'noopener,noreferrer'
    );
  });
});
