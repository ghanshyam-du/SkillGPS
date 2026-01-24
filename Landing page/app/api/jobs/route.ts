import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { job_title, country, city, remote_only, page = 0, limit = 25 } = body;

    const apiKey = process.env.THEIRSTACK_API_KEY;

    if (!apiKey) {
      return NextResponse.json(
        { error: "API key not configured" },
        { status: 500 }
      );
    }

    const requestBody: Record<string, unknown> = {
      page: page,
      limit: limit,
      posted_at_max_age_days: 7,
      order_by: [
        {
          desc: true,
          field: "date_posted",
        },
      ],
    };

    // Add job title filter
    if (job_title) {
      requestBody.job_title_or = [job_title];
    }

    // Add country filter
    if (country) {
      requestBody.job_country_code_or = [country];
    }

    // Add city filter
    if (city) {
      requestBody.job_location_pattern_or = [city];
    }

    // Add remote filter
    if (remote_only) {
      requestBody.remote = true;
    }

    const response = await fetch("https://api.theirstack.com/v1/jobs/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify(requestBody),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("[v0] Theirstack API error:", errorText);
      return NextResponse.json(
        { error: "Failed to fetch jobs", details: errorText },
        { status: response.status }
      );
    }

    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error("[v0] Error fetching jobs:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
