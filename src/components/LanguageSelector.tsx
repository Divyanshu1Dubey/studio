'use client';

import { useEffect, useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from './ui/button';

const LANGUAGE_KEY = 'agriassist_language';

export default function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const preferredLanguage = localStorage.getItem(LANGUAGE_KEY);
    if (!preferredLanguage) {
      setIsOpen(true);
    }
  }, []);

  const handleLanguageSelect = (language: string) => {
    localStorage.setItem(LANGUAGE_KEY, language);
    setIsOpen(false);
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-[425px]" onInteractOutside={(e) => e.preventDefault()}>
        <DialogHeader>
          <DialogTitle>Choose Your Language</DialogTitle>
          <DialogDescription>
            Please select your preferred language for the best experience.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <Button onClick={() => handleLanguageSelect('en')}>English</Button>
          <Button onClick={() => handleLanguageSelect('hi')} variant="secondary">
            हिन्दी (Hindi)
          </Button>
          <Button onClick={() => handleLanguageSelect('es')} variant="secondary">
            Español (Spanish)
          </Button>
        </div>
        <DialogFooter>
            <p className="text-xs text-muted-foreground">You can change this later in settings.</p>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
