import * as vscode from 'vscode';

export class CookerProvider implements vscode.TreeDataProvider<CookerItem> {
//   private _onDidChangeTreeData: vscode.EventEmitter<CookerItem | undefined | void> = new vscode.EventEmitter<
//     CookerItem | undefined | void
//   >();
//   readonly onDidChangeTreeData: vscode.Event<CookerItem | undefined | void> = this._onDidChangeTreeData.event;

  constructor() {
    // 초기화 작업이 필요하면 여기에 추가
  }

  getTreeItem(element: CookerItem): vscode.TreeItem {
    return element;
  } 

  getChildren(element?: CookerItem): Thenable<CookerItem[]> {
    if (element) {
      // 하위 항목이 없으므로 빈 배열 반환
      return Promise.resolve([]);
    } else {
      // 최상위 항목 생성
      const items: CookerItem[] = [
        new CookerItem('Legacy Cooker Item 1', vscode.TreeItemCollapsibleState.None),
        new CookerItem('Legacy Cooker Item 2', vscode.TreeItemCollapsibleState.None),
      ];
      return Promise.resolve(items);
    }
  }
}

export class CookerItem extends vscode.TreeItem {
  constructor(
    public readonly label: string,
    public readonly collapsibleState: vscode.TreeItemCollapsibleState,
  ) {
    super(label, collapsibleState);
  }
}