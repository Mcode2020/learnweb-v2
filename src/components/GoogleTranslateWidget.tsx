import { useEffect } from 'react';

declare global {
  interface Window {
    google?: any;
    googleTranslateElementInit?: () => void;
  }
}

const GoogleTranslateWidget = () => {
  useEffect(() => {
    const initWidget = () => {
      if (!window.google || !window.google.translate) {
        return;
      }

      const container = document.getElementById('google_translate_element');
      if (!container || container.childElementCount > 0) {
        return;
      }

      new window.google.translate.TranslateElement(
        {
          pageLanguage: 'en',
          includedLanguages: 'en,es,fr,de,it,pt,hi,ar,zh-CN,ja,ko',
          autoDisplay: false,
        },
        'google_translate_element'
      );
    };

    window.googleTranslateElementInit = initWidget;

    if (window.google && window.google.translate) {
      initWidget();
      return;
    }

    const scriptId = 'google-translate-script';
    if (!document.getElementById(scriptId)) {
      const script = document.createElement('script');
      script.id = scriptId;
      script.src =
        'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
      script.async = true;
      document.body.appendChild(script);
    }
  }, []);

  return (
    <div className="absolute -left-[9999px] -top-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
      <div id="google_translate_element" />
    </div>
  );
};

export default GoogleTranslateWidget;
