import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Building2,
  MapPin,
  Calendar,
  ExternalLink,
  DollarSign,
} from "lucide-react";

interface JobCardProps {
  job: {
    id: string;
    job_title: string;
    company_name: string;
    company_logo?: string;
    location?: string;
    remote?: boolean;
    date_posted: string;
    url: string;
    min_annual_salary?: number;
    max_annual_salary?: number;
    salary_currency?: string;
    job_description?: string;
  };
}

export function JobCard({ job }: JobCardProps) {
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffTime = Math.abs(now.getTime() - date.getTime());
    const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return "Today";
    if (diffDays === 1) return "Yesterday";
    if (diffDays < 7) return `${diffDays} days ago`;
    return date.toLocaleDateString();
  };

  const formatSalary = (min?: number, max?: number, currency?: string) => {
    if (!min && !max) return null;
    const curr = currency || "USD";
    const formatter = new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: curr,
      maximumFractionDigits: 0,
    });
    if (min && max) {
      return `${formatter.format(min)} - ${formatter.format(max)}`;
    }
    if (min) return `From ${formatter.format(min)}`;
    if (max) return `Up to ${formatter.format(max)}`;
    return null;
  };

  const salary = formatSalary(
    job.min_annual_salary,
    job.max_annual_salary,
    job.salary_currency
  );

  return (
    <Card className="bg-card border-border hover:border-accent transition-colors duration-200">
      <CardHeader className="pb-3">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3 min-w-0">
            {job.company_logo ? (
              <img
                src={job.company_logo || "/placeholder.svg"}
                alt={job.company_name}
                className="w-12 h-12 rounded-lg object-contain bg-muted shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-lg bg-secondary flex items-center justify-center shrink-0">
                <Building2 className="w-6 h-6 text-muted-foreground" />
              </div>
            )}
            <div className="min-w-0">
              <h3 className="font-semibold text-card-foreground text-lg leading-tight wrap-break-word">
                {job.job_title}
              </h3>
              <p className="text-muted-foreground text-sm mt-1">
                {job.company_name}
              </p>
            </div>
          </div>
          <span className="shrink-0 bg-accent/10 text-accent px-2 py-1 rounded text-xs">
            {formatDate(job.date_posted)}
          </span>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="flex flex-wrap gap-3 text-sm text-muted-foreground mb-4">
          {job.location && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              <span>{job.location}</span>
            </div>
          )}
          {job.remote && (
            <span className="text-xs border border-border px-2 py-1 rounded">
              Remote
            </span>
          )}
          {salary && (
            <div className="flex items-center gap-1">
              <DollarSign className="w-4 h-4" />
              <span>{salary}</span>
            </div>
          )}
          <div className="flex items-center gap-1">
            <Calendar className="w-4 h-4" />
            <span>{formatDate(job.date_posted)}</span>
          </div>
        </div>

        {job.job_description && (
          <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
            {job.job_description.slice(0, 200)}
            {job.job_description.length > 200 ? "..." : ""}
          </p>
        )}

        <div className="flex items-center justify-between gap-4 p-3 bg-secondary/50 rounded-lg">
          <div className="flex items-center gap-2 min-w-0">
            <Building2 className="w-5 h-5 text-primary shrink-0" />
            <span className="font-medium text-foreground truncate">{job.company_name}</span>
          </div>
          <Button
            asChild
            className="bg-accent hover:bg-accent/90 text-accent-foreground shrink-0"
          >
            <a href={job.url} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="w-4 h-4 mr-2" />
              Apply Now
            </a>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
