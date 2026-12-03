export const SCHOOL_URL = "https://www.packagingschool.com";

export function SchoolLink({ className = "" }: { className?: string }) {
  return (
    <a href={SCHOOL_URL} className={className}>
      Packaging School
    </a>
  );
}
