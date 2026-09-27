import { auth, signOut } from "@/auth";
import { db } from "@/db";
import { testTypes, testResults } from "@/db/schema";
import { eq, asc } from "drizzle-orm";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { AddResultDialog } from "@/components/add-result-dialog";
import { ResultsChart } from "@/components/results-chart";
import { DeleteResultButton } from "@/components/delete-result-button";

export default async function DashboardPage() {
  const session = await auth();
  if (!session?.user?.id) {
    redirect("/login");
  }

  const [allTestTypes, results] = await Promise.all([
    db.select().from(testTypes).orderBy(asc(testTypes.category), asc(testTypes.name)),
    db
      .select({
        id: testResults.id,
        value: testResults.value,
        takenOn: testResults.takenOn,
        notes: testResults.notes,
        testTypeId: testResults.testTypeId,
      })
      .from(testResults)
      .where(eq(testResults.userId, session.user.id))
      .orderBy(asc(testResults.takenOn)),
  ]);

  const testTypeById = new Map(allTestTypes.map((t) => [t.id, t]));

  const resultsByTestType = new Map<string, typeof results>();
  for (const r of results) {
    const list = resultsByTestType.get(r.testTypeId) ?? [];
    list.push(r);
    resultsByTestType.set(r.testTypeId, list);
  }

  const trackedTestTypeIds = [...resultsByTestType.keys()].sort((a, b) => {
    const tA = testTypeById.get(a);
    const tB = testTypeById.get(b);
    return (tA?.name ?? "").localeCompare(tB?.name ?? "");
  });

  return (
    <div className="min-h-screen bg-muted/20">
      <header className="border-b bg-background">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-4">
          <h1 className="text-lg font-semibold">HealthSnap</h1>
          <div className="flex items-center gap-3">
            <span className="text-sm text-muted-foreground">
              {session.user.email}
            </span>
            <form
              action={async () => {
                "use server";
                await signOut({ redirectTo: "/login" });
              }}
            >
              <Button variant="outline" size="sm" type="submit">
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-8">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-semibold">Your results</h2>
          <AddResultDialog testTypes={allTestTypes} />
        </div>

        {trackedTestTypeIds.length === 0 ? (
          <Card>
            <CardContent className="py-10 text-center text-muted-foreground">
              No results yet. Add your first blood test result to start
              tracking trends over time.
            </CardContent>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {trackedTestTypeIds.map((testTypeId) => {
              const testType = testTypeById.get(testTypeId);
              const testResultsForType = resultsByTestType.get(testTypeId) ?? [];
              if (!testType) return null;

              const latest = testResultsForType[testResultsForType.length - 1];
              const latestValue = Number(latest.value);
              const refLow = testType.refLow != null ? Number(testType.refLow) : null;
              const refHigh = testType.refHigh != null ? Number(testType.refHigh) : null;
              const outOfRange =
                (refLow != null && latestValue < refLow) ||
                (refHigh != null && latestValue > refHigh);

              const chartData = testResultsForType.map((r) => ({
                date: new Date(r.takenOn).toLocaleDateString(undefined, {
                  month: "short",
                  day: "numeric",
                  year: "2-digit",
                }),
                value: Number(r.value),
              }));

              return (
                <Card key={testTypeId}>
                  <CardHeader className="flex-row items-start justify-between space-y-0">
                    <div>
                      <CardTitle className="text-base">{testType.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {testType.category}
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <span className="text-xl font-semibold">
                          {latestValue} {testType.unit}
                        </span>
                        {outOfRange && (
                          <Badge variant="destructive">Out of range</Badge>
                        )}
                      </div>
                      {(refLow != null || refHigh != null) && (
                        <p className="text-xs text-muted-foreground">
                          Ref: {refLow ?? "–"}–{refHigh ?? "–"} {testType.unit}
                        </p>
                      )}
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ResultsChart
                      data={chartData}
                      unit={testType.unit}
                      refLow={refLow}
                      refHigh={refHigh}
                    />
                    <ul className="mt-2 space-y-1">
                      {[...testResultsForType].reverse().map((r) => (
                        <li
                          key={r.id}
                          className="flex items-center justify-between text-sm text-muted-foreground"
                        >
                          <span>
                            {new Date(r.takenOn).toLocaleDateString()} —{" "}
                            {Number(r.value)} {testType.unit}
                            {r.notes ? ` (${r.notes})` : ""}
                          </span>
                          <DeleteResultButton resultId={r.id} />
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
