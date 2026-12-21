// Opens Steam Big Picture and keeps running until it is closed.
//
// Use it as the command of Sunshine's "Steam Big Picture" app. Sunshine then
// sees the app end when Big Picture is closed, ends the stream, and opens a new
// Big Picture the next time. With the default steam:// command Sunshine never
// notices, and the next stream shows the bare desktop.
//
// Build: csc /target:winexe /out:BigPictureSession.exe BigPictureSession.cs
using System;
using System.Diagnostics;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;

static class BigPictureSession
{
    delegate bool EnumProc(IntPtr window, IntPtr param);
    [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc callback, IntPtr param);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr window);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr window, StringBuilder text, int size);
    [DllImport("user32.dll")] static extern uint GetWindowThreadProcessId(IntPtr window, out uint process);

    static bool IsBigPictureOpen()
    {
        bool found = false;
        EnumWindows(delegate(IntPtr window, IntPtr param)
        {
            if (!IsWindowVisible(window)) return true;
            var text = new StringBuilder(256);
            GetWindowText(window, text, text.Capacity);
            if (text.ToString().IndexOf("Big Picture", StringComparison.OrdinalIgnoreCase) < 0) return true;
            uint id;
            GetWindowThreadProcessId(window, out id);
            try
            {
                using (var process = Process.GetProcessById((int)id))
                    found = process.ProcessName.StartsWith("steam", StringComparison.OrdinalIgnoreCase);
            }
            catch (ArgumentException) { } // it just ended
            return !found;
        }, IntPtr.Zero);
        return found;
    }

    static void Main(string[] args)
    {
        // Through Explorer, so that Steam is not a child of this process and
        // stays running when Sunshine ends the session.
        if (args.Length == 0) Process.Start("explorer.exe", "steam://open/bigpicture");

        while (!IsBigPictureOpen()) Thread.Sleep(1000); // Steam may still be starting
        // Steam closes and reopens the window for a moment now and then.
        for (int missing = 0; missing < 5; missing = IsBigPictureOpen() ? 0 : missing + 1) Thread.Sleep(1000);
    }
}
