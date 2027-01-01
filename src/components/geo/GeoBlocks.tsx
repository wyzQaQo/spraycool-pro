import type { ReactNode } from "react";

export interface GeoAnswerLeadProps {
  /** Concise self-contained summary sentence (40-60 words). */
  children: ReactNode;
}

export function GeoAnswerLead({ children }: GeoAnswerLeadProps) {
  return (
    <p
      data-geo="answer-lead"
      className="text-lg leading-relaxed text-gray-300"
    >
      {children}
    </p>
  );
}

export interface GeoSpecRow {
  label: string;
  value: string;
}

export interface GeoSpecTableProps {
  caption: string;
  rows: GeoSpecRow[];
}

export function GeoSpecTable({ caption, rows }: GeoSpecTableProps) {
  return (
    <table data-geo="spec-table" className="w-full text-sm">
      <caption className="sr-only">{caption}</caption>
      <tbody>
        {rows.map((row) => (
          <tr key={row.label} className="border-b border-spray-500/10 last:border-0">
            <th
              scope="row"
              className="py-3 pe-4 text-start font-medium text-gray-400 align-top w-2/5"
            >
              {row.label}
            </th>
            <td className="py-3 text-white align-top">{row.value}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export interface GeoUseCase {
  scenario: string;
  detail: string;
}

export interface GeoUseCasesProps {
  items: GeoUseCase[];
}

export function GeoUseCases({ items }: GeoUseCasesProps) {
  return (
    <ul data-geo="use-cases" className="space-y-3">
      {items.map((item) => (
        <li key={item.scenario} className="flex gap-3">
          <span aria-hidden="true" className="text-spray-400">
            &bull;
          </span>
          <span>
            <strong className="font-semibold text-white">
              {item.scenario}:
            </strong>{" "}
            <span className="text-gray-300">{item.detail}</span>
          </span>
        </li>
      ))}
    </ul>
  );
}

export interface GeoComparisonRow {
  dimension: string;
  ours: string;
  alternative: string;
}

export interface GeoComparisonProps {
  caption: string;
  rows: GeoComparisonRow[];
  oursLabel: string;
  alternativeLabel: string;
}

export function GeoComparison({
  caption,
  rows,
  oursLabel,
  alternativeLabel,
}: GeoComparisonProps) {
  return (
    <table data-geo="comparison" className="w-full text-sm">
      <caption className="sr-only">{caption}</caption>
      <thead>
        <tr className="border-b border-spray-500/10">
          <th scope="col" className="py-3 pe-4 text-start font-medium text-gray-400">
            &nbsp;
          </th>
          <th scope="col" className="py-3 pe-4 text-start font-semibold text-spray-400">
            {oursLabel}
          </th>
          <th scope="col" className="py-3 text-start font-medium text-gray-400">
            {alternativeLabel}
          </th>
        </tr>
      </thead>
      <tbody>
        {rows.map((row) => (
          <tr key={row.dimension} className="border-b border-spray-500/10 last:border-0">
            <th scope="row" className="py-3 pe-4 text-start font-medium text-gray-400 align-top">
              {row.dimension}
            </th>
            <td className="py-3 pe-4 text-white align-top">{row.ours}</td>
            <td className="py-3 text-gray-400 align-top">{row.alternative}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
