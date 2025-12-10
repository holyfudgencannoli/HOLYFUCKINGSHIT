import 'react-native-reanimated';
import { Provider as PaperProvider } from 'react-native-paper';
// import { migrateDbIfNeeded } from '@db/migrations';
import { FormProvider } from 'react-hook-form';
// import * as Form from 'custom_modules/react-native-forms/src'
// import { SQLiteProvider } from 'expo-sqlite';
import Navigation from '@navigation/index';
// import { FormStateProvider } from 'src/context/FormStateProvider';

export default function App() {

	const handleInit = async (db) => {
        console.log("Initializing...")
		try {
			await migrateDbIfNeeded(db);
			console.log("✅ Migration complete!");
		} catch (err) {
			console.error("❌ Migration failed:", err);
    }
  }

	return (
		// <SQLiteProvider databaseName='mycologger_v2_dev.db' onInit={handleInit}>
			// {/* <FormStateProvider> */}
				// <PaperProvider>
				// 		{/* <FormProvider> */}
								<Navigation />
		// 				{/* </FormProvider>	 */}
		// 		</PaperProvider>
		// 	{/* </FormStateProvider> */}
		// </SQLiteProvider>
	);
}
