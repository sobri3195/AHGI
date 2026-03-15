import { Card } from "@/components/ui/card";
import { appModules, moduleSummary } from "@/data/moduleCatalog";

const Index = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">AHGI Platform Modules</h1>
        <p className="mt-1 text-muted-foreground">
          All modules are connected with {moduleSummary.totalFeatures} integrated features.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {appModules.map((module) => (
          <Card key={module.name} className="p-4">
            <h2 className="font-semibold">{module.name}</h2>
            <p className="mt-2 text-sm text-muted-foreground">
              {module.features.length} features available in this module.
            </p>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Index;
