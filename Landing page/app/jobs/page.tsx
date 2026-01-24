"use client";

import React from "react";
import { Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { Header } from "@/components/header";
import { JobCard } from "@/components/job-card";
import { Button } from "@/components/ui/button";  // ✅ Fixed
import { Input } from "@/components/ui/input";    // ✅ Fixed
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Loader2, ArrowLeft, Briefcase, MapPin, Globe, Filter } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import useSWR from "swr";
import Loading from "./loading";

interface Job {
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
}

interface JobsResponse {
  data: Job[];
  total: number;
  page: number;
}

const fetcher = async (url: string, body: object) => {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error("Failed to fetch jobs");
  return res.json();
};

const COUNTRIES = [
  { code: "US", name: "United States" },
  { code: "GB", name: "United Kingdom" },
  { code: "CA", name: "Canada" },
  { code: "AU", name: "Australia" },
  { code: "DE", name: "Germany" },
  { code: "FR", name: "France" },
  { code: "IN", name: "India" },
  { code: "NL", name: "Netherlands" },
  { code: "SG", name: "Singapore" },
  { code: "AE", name: "United Arab Emirates" },
  { code: "JP", name: "Japan" },
  { code: "BR", name: "Brazil" },
  { code: "ES", name: "Spain" },
  { code: "IT", name: "Italy" },
  { code: "SE", name: "Sweden" },
  { code: "CH", name: "Switzerland" },
  { code: "IE", name: "Ireland" },
  { code: "NZ", name: "New Zealand" },
  { code: "PL", name: "Poland" },
  { code: "MX", name: "Mexico" },
];

function JobsPageContent() {
  const searchParams = useSearchParams();
  const [searchQuery, setSearchQuery] = useState(searchParams?.get("query") || "");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [country, setCountry] = useState("");
  const [city, setCity] = useState("");
  const [remoteOnly, setRemoteOnly] = useState(false);
  const [submittedFilters, setSubmittedFilters] = useState<{
    country: string;
    city: string;
    remoteOnly: boolean;
  }>({ country: "", city: "", remoteOnly: false });
  const [hasSearched, setHasSearched] = useState(false);

  const { data, error, isLoading, mutate } = useSWR<JobsResponse>(
    hasSearched ? ["/api/jobs", submittedQuery, submittedFilters.country, submittedFilters.city, submittedFilters.remoteOnly] : null,
    ([url]) => fetcher(url, { 
      job_title: submittedQuery || undefined,
      country: submittedFilters.country || undefined,
      city: submittedFilters.city || undefined,
      remote_only: submittedFilters.remoteOnly || undefined,
    }),
    {
      revalidateOnFocus: false,
      refreshInterval: 60000, // Refresh every minute for new jobs
    }
  );

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(searchQuery);
    setSubmittedFilters({ country, city, remoteOnly });
    setHasSearched(true);
    mutate();
  };

  const clearFilters = () => {
    setSearchQuery("");
    setCountry("");
    setCity("");
    setRemoteOnly(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Back Button */}
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Link>

          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-2">
              Live Job Posts
            </h1>
            <p className="text-muted-foreground">
              Discover the latest job opportunities from top companies
            </p>
          </div>

          {/* Search Form */}
          <Card className="mb-8 border-border">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                <Search className="w-5 h-5 text-accent" />
                Search Jobs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-4">
                {/* Job Title Input */}
                <div className="space-y-2">
                  <Label htmlFor="job-title" className="text-sm font-medium text-foreground">
                    Job Title / Position
                  </Label>
                  <div className="flex gap-3">
                    <Input
                      id="job-title"
                      type="text"
                      placeholder="e.g., Software Engineer, Product Manager, Data Scientist"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="flex-1 bg-background border-input focus:border-accent focus:ring-accent"
                    />
                  </div>
                </div>

                {/* Filters Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {/* Country Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="country" className="text-sm font-medium text-foreground flex items-center gap-1">
                      <Globe className="w-4 h-4" />
                      Country
                    </Label>
                    <Select value={country} onValueChange={setCountry}>
                      <SelectTrigger id="country" className="bg-background border-input">
                        <SelectValue placeholder="All Countries" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="all">All Countries</SelectItem>
                        {COUNTRIES.map((c) => (
                          <SelectItem key={c.code} value={c.code}>
                            {c.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {/* City Filter */}
                  <div className="space-y-2">
                    <Label htmlFor="city" className="text-sm font-medium text-foreground flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      City
                    </Label>
                    <Input
                      id="city"
                      type="text"
                      placeholder="e.g., New York, London"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="bg-background border-input focus:border-accent focus:ring-accent"
                    />
                  </div>

                  {/* Remote Only Checkbox */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground">Work Type</Label>
                    <div className="flex items-center space-x-2 h-10">
                      <Checkbox 
                        id="remote" 
                        checked={remoteOnly}
                        onCheckedChange={(checked) => setRemoteOnly(checked === true)}
                        className="data-[state=checked]:bg-accent data-[state=checked]:border-accent"
                      />
                      <Label htmlFor="remote" className="text-sm text-muted-foreground cursor-pointer">
                        Remote Only
                      </Label>
                    </div>
                  </div>

                  {/* Search Button */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium text-foreground invisible sm:visible">Action</Label>
                    <div className="flex gap-2">
                      <Button
                        type="submit"
                        disabled={isLoading}
                        className="flex-1 bg-accent hover:bg-accent/90 text-accent-foreground"
                      >
                        {isLoading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : (
                          <>
                            <Search className="w-4 h-4 mr-2" />
                            Search
                          </>
                        )}
                      </Button>
                      <Button
                        type="button"
                        variant="outline"
                        onClick={clearFilters}
                        className="border-border hover:border-accent bg-transparent"
                      >
                        <Filter className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground">
                  Leave fields empty to browse all recent jobs from the past 7 days
                </p>
              </form>
            </CardContent>
          </Card>

          {/* Results Section */}
          {!hasSearched && (
            <Card className="border-border">
              <CardContent className="py-16 text-center">
                <div className="w-16 h-16 rounded-full bg-secondary mx-auto mb-4 flex items-center justify-center">
                  <Briefcase className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  Start Your Job Search
                </h3>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Enter a job title above to find the latest opportunities, or
                  click search to browse all recent job posts.
                </p>
              </CardContent>
            </Card>
          )}

          {isLoading && (
            <div className="flex flex-col items-center justify-center py-16">
              <Loader2 className="w-10 h-10 text-accent animate-spin mb-4" />
              <p className="text-muted-foreground">Searching for jobs...</p>
            </div>
          )}

          {error && (
            <Card className="border-destructive bg-destructive/5">
              <CardContent className="py-8 text-center">
                <p className="text-destructive font-medium">
                  Failed to fetch jobs. Please try again.
                </p>
              </CardContent>
            </Card>
          )}

          {data && !isLoading && (
            <>
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 mb-6">
                <div>
                  <p className="text-muted-foreground">
                    Found{" "}
                    <span className="font-semibold text-foreground">
                      {data.total || data.data?.length || 0}
                    </span>{" "}
                    jobs
                    {submittedQuery && (
                      <>
                        {" "}
                        for{" "}
                        <span className="font-semibold text-accent">
                          {`"${submittedQuery}"`}
                        </span>
                      </>
                    )}
                  </p>
                  {/* Active Filters Display */}
                  <div className="flex flex-wrap gap-2 mt-2">
                    {submittedFilters.country && (
                      <span className="inline-flex items-center gap-1 text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                        <Globe className="w-3 h-3" />
                        {COUNTRIES.find(c => c.code === submittedFilters.country)?.name || submittedFilters.country}
                      </span>
                    )}
                    {submittedFilters.city && (
                      <span className="inline-flex items-center gap-1 text-xs bg-secondary text-secondary-foreground px-2 py-1 rounded-full">
                        <MapPin className="w-3 h-3" />
                        {submittedFilters.city}
                      </span>
                    )}
                    {submittedFilters.remoteOnly && (
                      <span className="inline-flex items-center text-xs bg-accent/20 text-accent px-2 py-1 rounded-full">
                        Remote Only
                      </span>
                    )}
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => mutate()}
                  className="border-border hover:border-accent bg-transparent shrink-0"
                >
                  Refresh
                </Button>
              </div>

              {data.data && data.data.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {data.data.map((job: Job) => (
                    <JobCard key={job.id} job={job} />
                  ))}
                </div>
              ) : (
                <Card className="border-border">
                  <CardContent className="py-12 text-center">
                    <p className="text-muted-foreground">
                      No jobs found. Try a different search term.
                    </p>
                  </CardContent>
                </Card>
              )}
            </>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-primary py-8 px-4">
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-primary-foreground/70 text-sm">
            © 2026 SkillGPS. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

export default function JobsPage() {
  return (
    <Suspense fallback={<Loading />}>
      <JobsPageContent />
    </Suspense>
  );
}
