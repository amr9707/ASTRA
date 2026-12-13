import { useEffect, useState } from 'react';

// هوك مخصص (custom hook): بيتابع مسار الصفحة الحالي (بدون مكتبة Router)،
// وبيرجع المسار ودالة navigate للتنقل بين الصفحات.
export function useRoute() {
  const [currentPath, setCurrentPath] = useState(window.location.pathname);

  useEffect(() => {
    const handlePopState = () => setCurrentPath(window.location.pathname);
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  function navigate(path) {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  }

  return { currentPath, navigate };
}
