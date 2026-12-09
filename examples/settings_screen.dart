import 'package:flutter/material.dart';

void main() => runApp(const MaterialApp(home: SettingsScreen()));

class SettingsScreen extends StatefulWidget {
  const SettingsScreen({super.key});

  @override
  State<SettingsScreen> createState() => _SettingsScreenState();
}

class _SettingsScreenState extends State<SettingsScreen> {
  final search = TextEditingController();
  bool reminders = true;

  void clearFilter() {
    setState(() {
      search.clear();
    });
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      backgroundColor: Colors.white,
      appBar: AppBar(
        title: const Text('Settings'),
        actions: [
          IconButton(
            tooltip: 'Clear filter',
            icon: const Icon(Icons.clear),
            onPressed: search.text.isEmpty ? null : clearFilter,
          ),
        ],
      ),
      body: ListView(
        children: [
          Padding(
            padding: const EdgeInsets.all(16),
            child: TextField(
              controller: search,
              decoration: const InputDecoration(labelText: 'Filter settings'),
              onChanged: (_) => setState(() {}),
            ),
          ),
          if ('account'.contains(search.text.toLowerCase()))
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 16),
              child: Text(
                'Account',
                style: TextStyle(
                  color: Color(0xFF999999),
                  fontSize: 14,
                ),
              ),
            ),
          if ('language'.contains(search.text.toLowerCase()))
            const Padding(
              padding: EdgeInsets.symmetric(horizontal: 5),
              child: Text(
                'Language',
                style: TextStyle(
                  color: Color(0xFF999999),
                  fontSize: 14,
                ),
              ),
            ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Row(
              children: [
                SizedBox(
                  width: 220,
                  child: Text(
                    reminders ? 'Reminders enabled' : 'Reminders disabled',
                  ),
                ),
                const SizedBox(width: 24),
                SizedBox(
                  width: 128,
                  child: FilledButton(
                    onPressed: () => setState(() => reminders = !reminders),
                    child: const Text('Toggle'),
                  ),
                ),
              ],
            ),
          ),
          const SizedBox(height: 8),
          const Divider(),
          const ListTile(
            leading: Icon(Icons.info_outline),
            title: Text('About'),
            subtitle: Text('Manage alerts and display preferences.'),
          ),
        ],
      ),
    );
  }
}
