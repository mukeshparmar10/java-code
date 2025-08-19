import java.io.*;
class ShutDown
{
	public static void main(String arg[]) throws IOException
	{
		Runtime runtime = Runtime.getRuntime();
		//Process proc = runtime.exec("shutdown -s -t 0");
		Process proc = runtime.exec("notepad");
		Process proc1 = runtime.exec("mspaint");
		System.exit(0);
	}
}