#pragma once

#include <string>
#include <memory>

namespace NativeIDE {

class ProjectManager {
public:
    ProjectManager() = default;
    ~ProjectManager() = default;

    bool OpenProject(const std::wstring& projectPath);
    bool OpenFolder(const std::wstring& folderPath);
    bool CreateNewProject(const std::wstring& projectPath, const std::wstring& projectType);
    std::wstring GetCurrentProject() const;

private:
    std::wstring m_currentProjectPath;
};

} // namespace NativeIDE