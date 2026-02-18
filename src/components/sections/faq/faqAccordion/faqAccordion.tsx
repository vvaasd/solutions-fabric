// import styles from './faqAccordion.module.css';
import { FAQ } from '@/components/sections/faq/faqAccordion/faqAccordion.const';
import {
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
  Accordion,
} from '@/components/ui';

export const FaqAccordion = () => {
  return (
    <Accordion type="multiple" className="mt-9 max-w-[900px]">
      {FAQ.map(({ answer, question }, index) => (
        <AccordionItem
          value={'item-' + index}
          key={index}
          className="text-primary border-primary data-[state=open]:bg-green mt-9 border bg-transparent first:mt-0">
          <AccordionTrigger className="p-6 text-2xl hover:no-underline">
            {question}
          </AccordionTrigger>
          <AccordionContent className="text-foreground/95 px-6 text-2xl font-light [&_ol]:mt-2 [&_ol]:ml-6 [&_ol]:list-decimal [&_p~p]:mt-4 [&_ul]:mt-2 [&_ul]:ml-6 [&_ul]:list-disc">
            {answer}
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
};
