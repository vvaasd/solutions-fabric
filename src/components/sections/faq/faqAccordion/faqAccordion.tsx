// import styles from './faqAccordion.module.css';
import { Bordered } from '@/components/bordered';
import { FAQ } from '@/components/sections/faq/faqAccordion/faqAccordion.const';
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Accordion,
} from '@/components/ui';
import { cn } from '@/lib';

export const FaqAccordion = () => {
  return (
    <Accordion
      type="multiple"
      className="desktop:w-[900px] max-desktop:mt-7 max-desktop:w-full mt-9">
      {FAQ.map(({ answer, question }, index) => (
        <Bordered
          suppressHydrationWarning
          cutSide="right"
          withArrow
          className={cn(
            'max-desktop:mt-3 mt-9 w-full! first:mt-0',
            'intersect-once intersect:motion-delay-100 not-intersect:opacity-0 intersect:motion-opacity-in-0 intersect:motion-translate-x-in-25 intersect:motion-ease-spring-smooth'
          )}
          key={index}>
          <AccordionItem
            value={'item-' + index}
            className="text-primary border-none bg-transparent">
            <AccordionTrigger className="max-desktop:text-[9px] max-desktop:p-2 p-6 text-2xl hover:no-underline">
              {question}
            </AccordionTrigger>
            <AccordionContent className="max-desktop:text-[8px] max-desktop:pb-2 text-foreground/95 max-desktop:px-2 px-6 text-2xl font-light [&_ol]:mt-2 [&_ol]:ml-6 [&_ol]:list-decimal [&_p~p]:mt-4 [&_ul]:mt-2 [&_ul]:ml-6 [&_ul]:list-disc">
              {answer}
            </AccordionContent>
          </AccordionItem>
        </Bordered>
      ))}
    </Accordion>
  );
};
