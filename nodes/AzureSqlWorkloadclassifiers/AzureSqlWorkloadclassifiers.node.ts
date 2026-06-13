import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSqlWorkloadclassifiers implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure SQL Workloadclassifiers',
                name: 'N8nDevAzureSqlWorkloadclassifiers',
                icon: { light: 'file:./azure-sql-workloadclassifiers.png', dark: 'file:./azure-sql-workloadclassifiers.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Azure SQL Database management API provides RESTful web APIs for database CRUD operations.',
                defaults: { name: 'Azure SQL Workloadclassifiers' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSqlWorkloadclassifiersApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
