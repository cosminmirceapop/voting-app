# How to Restart the Server

To restart the application server, follow these steps:

1.  **Stop the running server**:
    *   If you have the terminal open, press `Ctrl + C` to stop the process.

2.  **Clear ports (if "Port in use" error occurs)**:
    *   If you see an error saying the port (3000 or 3001) is already in use, you can run the following PowerShell command to force-close those processes:
    
    ```powershell
    Get-NetTCPConnection -LocalPort 3000,3001 -ErrorAction SilentlyContinue | Select-Object -ExpandProperty OwningProcess | Where-Object { $_ -gt 0 } | Sort-Object -Unique | ForEach-Object { Stop-Process -Id $_ -Force }
    ```

3.  **Start the server**:
    *   Run the command:
    
    ```bash
    npm run dev
    ```

This will invoke the Next.js development server on `http://localhost:3000` (or the next available port).
