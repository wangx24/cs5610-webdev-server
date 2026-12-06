import ModulesDao from "./dao";
import { requireFaculty } from "../auth";
export default function ModuleRoutes(app, db) {
  const dao = ModulesDao(db);
  const findModulesForCourse = async (req, res) => {
    const { courseId } = req.params;
    const modules = await dao.findModulesForCourse(courseId);
    res.json(modules);
  };
  const createModuleForCourse = async (req, res) => {
    if (!requireFaculty(req, res)) return;
    const { courseId } = req.params;
    const created = await dao.createModule({
      ...req.body,
      course: courseId,
    });
    res.json(created);
  };
  const deleteModule = async (req, res) => {
    if (!requireFaculty(req, res)) return;
    const status = await dao.deleteModule(req.params.moduleId);
    res.send(status);
  };
  const updateModule = async (req, res) => {
    if (!requireFaculty(req, res)) return;
    const status = await dao.updateModule(
      req.params.moduleId,
      req.body,
    );
    res.send(status);
  };
  app.get("/api/courses/:courseId/modules", findModulesForCourse);
  app.post("/api/courses/:courseId/modules", createModuleForCourse);
  app.delete("/api/modules/:moduleId", deleteModule);
  app.put("/api/modules/:moduleId", updateModule);
}