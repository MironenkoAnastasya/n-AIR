"use client"

import { FAQ, FaqItem, POPULAR_IDS, TopicId, TOPICS } from '@/lib/support/faq';
import React, { useState } from 'react';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '../ui/accordion';
import { Search } from 'lucide-react';
import { Input } from '../ui/input';


function normalize(text: string) {
  return text.toLowerCase().replace(/[’ʼ`]/g, "'").trim();
}

const SupportCenter = () => {
    const [query, setquery] = useState('');
    const q = normalize(query);
    const searching = q.length > 0;
    let items: FaqItem [];
    const [topicId, settopicId] = useState<TopicId>('popular');
    if (searching) {
    // Шукаємо по всіх темах: кожне слово запиту має бути в питанні або відповіді
    const words = q.split(/\s+/);
    items = FAQ.filter((item) => {
      const text = normalize(`${item.question} ${item.answer.join(" ")}`);
      return words.every((w) => text.includes(w));
    });
  }
  else 
    if (topicId === "popular") {
    items = POPULAR_IDS.map((id) => FAQ.find((f) => f.id === id)!);
  } else {
    items = FAQ.filter((f) => f.topic === topicId);
  }
    const topic = TOPICS.find((t) => t.id === topicId)!;
  const heading = searching ? "Результати пошуку" : topic.title;
  const subheading = searching ? `Знайдено: ${items.length}` : topic.subtitle;
    return (
        <div>
            <div className="relative">
        <Search className="pointer-events-none absolute top-1/2 left-4 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          type="search"
          value={query}
          onChange={(e) => setquery(e.target.value)}
          placeholder="Пошук питань"
          aria-label="Пошук питань"
          className="h-11 rounded-full bg-card pl-10"
        />
      </div>
        <div className='grid grid-cols-2 '>
            <div className=''>
                <ul>
                    {TOPICS.map((t) => { 
                        return <li key={t.id}>
                            <button onClick={() =>{settopicId(t.id)}}>
                                {t.title}
                            </button>
                        </li>
                    }) }
                </ul>
            </div>

            <div>
                <h2>{heading}</h2>
                <p>{subheading}</p>
                <Accordion type='single' collapsible key={topicId}> 
                    {items.map((item) => (
                        <AccordionItem key={item.id} value={item.id}>
                            <AccordionTrigger>
                                {item.question}
                            </AccordionTrigger>
                            <AccordionContent>
                                {item.answer.map((p, i) =><p key={i}>{p}</p>)}
                            </AccordionContent>
                        </AccordionItem>
                    ))}
                </Accordion>
            </div>
        </div>
        </div>
    );
}

export default SupportCenter;
