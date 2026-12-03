import { useCallback, useEffect, useMemo, useState } from 'react';
import { MediaResource } from '../types';
import { INITIAL_MEDIA_RESOURCES } from '../data/mediaResources';

const STORAGE_KEY = 'labbac_imported_resources_v1';

export function useImportedResources() {
  const [customResources, setCustomResources] = useState<MediaResource[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(customResources));
    } catch {
      // Ignore storage quota errors
    }
  }, [customResources]);

  const allResources = useMemo(
    () => [...customResources, ...INITIAL_MEDIA_RESOURCES],
    [customResources]
  );

  const addResource = useCallback((resource: Omit<MediaResource, 'id' | 'createdAt'>) => {
    const newItem: MediaResource = {
      ...resource,
      id: `custom-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setCustomResources((prev) => [newItem, ...prev]);
    return newItem;
  }, []);

  const addManyResources = useCallback((items: Omit<MediaResource, 'id' | 'createdAt'>[]) => {
    const now = new Date().toISOString().slice(0, 10);
    const prepared: MediaResource[] = items.map((item, idx) => ({
      ...item,
      id: `custom-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: now,
    }));
    setCustomResources((prev) => [...prepared, ...prev]);
    return prepared.length;
  }, []);

  const removeCustomResource = useCallback((id: string) => {
    setCustomResources((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const getResourcesForLesson = useCallback(
    (lessonId: string) => allResources.filter((r) => r.lessonId === lessonId),
    [allResources]
  );

  return {
    customResources,
    allResources,
    addResource,
    addManyResources,
    removeCustomResource,
    getResourcesForLesson,
  };
}
